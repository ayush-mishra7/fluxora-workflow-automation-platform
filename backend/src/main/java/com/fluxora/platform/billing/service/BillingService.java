package com.fluxora.platform.billing.service;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.billing.domain.Subscription;
import com.fluxora.platform.billing.repository.SubscriptionRepository;
import com.fluxora.platform.user.domain.Plan;
import com.fluxora.platform.user.domain.User;
import com.fluxora.platform.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class BillingService {

    private final SubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;

    @Value("${naming.razorpay.key:rzp_test_123}")
    private String keyId;

    @Value("${naming.razorpay.secret:secret}")
    private String keySecret;

    // We will just mock the actual Razorpay client call if key is dummy,
    // or use it if real. For this generated code, we assume mock or real.
    // Since we don't have real keys, we'll implement a wrapper logic.

    @Transactional
    public String createSubscription(UserPrincipal principal, Plan plan) {
        User user = userRepository.findById(principal.getId()).orElseThrow();

        // In real impl, call Razorpay API to create subscription
        // RazorpayClient client = new RazorpayClient(keyId, keySecret);
        // JSONObject subRequest = new JSONObject();
        // subRequest.put("plan_id", getPlanId(plan));
        // subRequest.put("total_count", 12);
        // Subscription subscription = client.subscriptions.create(subRequest);

        // Mocking ID for now
        String subId = "sub_" + System.currentTimeMillis();

        Subscription subscription = Subscription.builder()
                .user(user)
                .plan(plan)
                .razorpaySubscriptionId(subId)
                .status("created")
                .startedAt(LocalDateTime.now())
                .build();

        subscriptionRepository.save(subscription);
        return subId;
    }

    @Transactional
    public void handleWebhook(String payload, String signature) {
        // Verify signature (hmac logic)
        // Parse payload
        // Update subscription status
        // Update User Plan and Credits
        log.info("Received Webhook: {}", payload);

        // Mock logic: assume it's "subscription.activated"
        // In reality we parse JSON
    }
}
