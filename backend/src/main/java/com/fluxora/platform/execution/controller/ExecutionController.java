package com.fluxora.platform.execution.controller;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.execution.dto.ExecutionDto;
import com.fluxora.platform.execution.service.ExecutionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ExecutionController {

    private final ExecutionService executionService;

    @PostMapping("/workflows/{id}/execute")
    public ResponseEntity<ExecutionDto.Response> execute(@AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID id) {
        // Default trigger type "Manual" for API calls
        return ResponseEntity.ok(executionService.triggerExecution(id, principal, "Manual"));
    }

    @GetMapping("/executions")
    public ResponseEntity<List<ExecutionDto.Response>> listRequest(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(executionService.getUserExecutions(principal));
    }
}
