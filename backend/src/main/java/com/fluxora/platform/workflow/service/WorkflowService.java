package com.fluxora.platform.workflow.service;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.execution.domain.Execution;
import com.fluxora.platform.execution.domain.ExecutionStatus;
import com.fluxora.platform.execution.repository.ExecutionRepository;
import com.fluxora.platform.user.domain.User;
import com.fluxora.platform.user.repository.UserRepository;
import com.fluxora.platform.workflow.domain.Workflow;
import com.fluxora.platform.workflow.domain.WorkflowStatus;
import com.fluxora.platform.workflow.dto.WorkflowDto;
import com.fluxora.platform.workflow.repository.WorkflowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WorkflowService {

    private final WorkflowRepository workflowRepository;
    private final UserRepository userRepository;
    private final ExecutionRepository executionRepository;

    @Transactional(readOnly = true)
    public List<WorkflowDto.Response> getUserWorkflows(UserPrincipal principal) {
        List<Workflow> workflows = workflowRepository.findByOwnerId(principal.getId());
        return workflows.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional
    public WorkflowDto.Response createWorkflow(UserPrincipal principal, WorkflowDto.Request request) {
        User owner = userRepository.findById(principal.getId()).orElseThrow();

        // Calculate steps count from definition if possible, simplistic for now
        int steps = 0;
        if (request.getDefinition() != null && request.getDefinition().containsKey("nodes")) {
            steps = ((List<?>) request.getDefinition().get("nodes")).size();
        }

        Workflow workflow = Workflow.builder()
                .owner(owner)
                .name(request.getName())
                .description(request.getDescription())
                .definition(request.getDefinition())
                .status(WorkflowStatus.DRAFT)
                .stepsCount(steps)
                .build();

        return mapToDto(workflowRepository.save(workflow));
    }

    @Transactional
    public WorkflowDto.Response updateWorkflow(UUID id, WorkflowDto.Request request, UserPrincipal principal) {
        Workflow workflow = getWorkflowOrThrow(id, principal);

        workflow.setName(request.getName());
        workflow.setDescription(request.getDescription());
        workflow.setDefinition(request.getDefinition());

        if (request.getDefinition() != null && request.getDefinition().containsKey("nodes")) {
            workflow.setStepsCount(((List<?>) request.getDefinition().get("nodes")).size());
        }

        return mapToDto(workflowRepository.save(workflow));
    }

    @Transactional
    public void deleteWorkflow(UUID id, UserPrincipal principal) {
        Workflow workflow = getWorkflowOrThrow(id, principal);
        workflowRepository.delete(workflow);
    }

    @Transactional
    public WorkflowDto.Response toggleStatus(UUID id, UserPrincipal principal) {
        Workflow workflow = getWorkflowOrThrow(id, principal);
        if (workflow.getStatus() == WorkflowStatus.ACTIVE) {
            workflow.setStatus(WorkflowStatus.PAUSED);
        } else {
            workflow.setStatus(WorkflowStatus.ACTIVE);
        }
        return mapToDto(workflowRepository.save(workflow));
    }

    @Transactional(readOnly = true)
    public WorkflowDto.Response getWorkflowQuery(UUID id, UserPrincipal principal) {
        return mapToDto(getWorkflowOrThrow(id, principal));
    }

    private Workflow getWorkflowOrThrow(UUID id, UserPrincipal principal) {
        Workflow workflow = workflowRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workflow not found"));
        if (!workflow.getOwner().getId().equals(principal.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        return workflow;
    }

    private WorkflowDto.Response mapToDto(Workflow wf) {
        // Fetch stats
        List<Execution> executions = executionRepository.findByWorkflowId(wf.getId());

        // Last run
        var lastRun = executions.stream()
                .map(Execution::getTriggeredAt)
                .max(java.time.LocalDateTime::compareTo)
                .orElse(null);

        // Success rate
        long successCount = executions.stream()
                .filter(e -> e.getStatus() == ExecutionStatus.SUCCESS)
                .count();
        int rate = executions.isEmpty() ? 0
                : (int) ((UserPrincipal.class != null ? successCount : 0) * 100 / executions.size());
        // Fix weird logic due to tired typing:
        rate = executions.isEmpty() ? 0 : (int) ((double) successCount / executions.size() * 100);

        return WorkflowDto.Response.builder()
                .id(wf.getId())
                .name(wf.getName())
                .description(wf.getDescription())
                .status(wf.getStatus())
                .definition(wf.getDefinition())
                .stepsCount(wf.getStepsCount())
                .lastRun(lastRun)
                .successRate(rate)
                .createdAt(wf.getCreatedAt())
                .updatedAt(wf.getUpdatedAt())
                .build();
    }
}
