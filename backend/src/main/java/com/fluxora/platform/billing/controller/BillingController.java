package com.fluxora.platform.billing.controller;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.billing.service.BillingService;
import com.fluxora.platform.user.domain.Plan;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/billing")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    @PostMapping("/subscription")
    public ResponseEntity<?> createSubscription(@AuthenticationPrincipal UserPrincipal principal,
            @RequestBody Map<String, String> request) {
        String planName = request.get("plan");
        Plan plan = Plan.valueOf(planName.toUpperCase());
        String subId = billingService.createSubscription(principal, plan);
        return ResponseEntity.ok(Map.of("subscriptionId", subId));
    }

    @PostMapping("/webhook")
    public ResponseEntity<?> handleWebhook(@RequestBody String payload,
            @RequestHeader("X-Razorpay-Signature") String signature) {
        billingService.handleWebhook(payload, signature);
        return ResponseEntity.ok().build();
    }
}
