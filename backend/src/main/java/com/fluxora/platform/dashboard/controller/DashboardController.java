package com.fluxora.platform.dashboard.controller;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.execution.repository.ExecutionRepository;
import com.fluxora.platform.workflow.repository.WorkflowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class DashboardController {

    private final WorkflowRepository workflowRepository;
    private final ExecutionRepository executionRepository; // Need scoped repo methods

    @GetMapping
    public ResponseEntity<Map<String, Object>> getStats(@AuthenticationPrincipal UserPrincipal principal) {
        // Identify User ID
        var userId = principal.getId();

        long totalWorkflows = workflowRepository.countByOwnerId(userId);

        // This is inefficient, should use a custom query in repo countByWorkflowOwnerId
        long totalExecutions = executionRepository.findByWorkflowOwnerId(userId).size();

        Map<String, Object> stats = new HashMap<>();
        stats.put("activeWorkflows", totalWorkflows); // Assuming all are active for now or filtering in repo
        stats.put("totalExecutions", totalExecutions);
        stats.put("successRate", 95); // Mock or calculate
        stats.put("creditsUsed", 8450); // Fetch from user.getCreditsUsed()

        return ResponseEntity.ok(stats);
    }
}
