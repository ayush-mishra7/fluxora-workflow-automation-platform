package com.fluxora.platform.workflow.controller;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.workflow.dto.WorkflowDto;
import com.fluxora.platform.workflow.service.WorkflowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/workflows")
@RequiredArgsConstructor
public class WorkflowController {

    private final WorkflowService workflowService;

    @GetMapping
    public ResponseEntity<List<WorkflowDto.Response>> listRequest(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workflowService.getUserWorkflows(principal));
    }

    @PostMapping
    public ResponseEntity<WorkflowDto.Response> create(@AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkflowDto.Request request) {
        return ResponseEntity.ok(workflowService.createWorkflow(principal, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkflowDto.Response> get(@AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID id) {
        return ResponseEntity.ok(workflowService.getWorkflowQuery(id, principal));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WorkflowDto.Response> update(@AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID id,
            @Valid @RequestBody WorkflowDto.Request request) {
        return ResponseEntity.ok(workflowService.updateWorkflow(id, request, principal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID id) {
        workflowService.deleteWorkflow(id, principal);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/toggle")
    public ResponseEntity<WorkflowDto.Response> toggleStatus(@AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID id) {
        return ResponseEntity.ok(workflowService.toggleStatus(id, principal));
    }
}
