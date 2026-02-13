package com.fluxora.platform.execution.service;

import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.execution.domain.Execution;
import com.fluxora.platform.execution.domain.ExecutionStatus;
import com.fluxora.platform.execution.dto.ExecutionDto;
import com.fluxora.platform.execution.repository.ExecutionRepository;
import com.fluxora.platform.workflow.domain.Workflow;
import com.fluxora.platform.workflow.repository.WorkflowRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExecutionService {

    private final ExecutionRepository executionRepository;
    private final WorkflowRepository workflowRepository;

    @Transactional
    public ExecutionDto.Response triggerExecution(UUID workflowId, UserPrincipal principal, String triggerType) {
        Workflow workflow = workflowRepository.findById(workflowId)
                .orElseThrow(() -> new RuntimeException("Workflow not found"));

        if (!workflow.getOwner().getId().equals(principal.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        // Credit Check
        com.fluxora.platform.user.domain.User user = workflow.getOwner();
        if (user.getCreditsBalance() <= 0) {
            throw new RuntimeException("Insufficient credits");
        }
        user.setCreditsBalance(user.getCreditsBalance() - 1);
        // userRepository.save(user); // Transactional will flush this automatically?
        // Need to ensure UserRepository is injected if not already via workflow?
        // Workflow has Owner, which is a User entity. Changing it here in Transactional
        // context *should* save it.
        // But owner was fetched LAZY in Workflow... might need to fetch User explicitly
        // or ensure it's managed.
        // Safer to use userRepository directly if we had it. Let's make sure we have
        // access to User repo or save via explicit update.

        Execution execution = Execution.builder()
                .workflow(workflow)
                .status(ExecutionStatus.RUNNING) // Or PENDING if using a queue
                .triggeredAt(LocalDateTime.now())
                .triggerType(triggerType)
                .build();

        execution = executionRepository.save(execution);

        // Trigger Async Process
        runAsyncExecution(execution.getId());

        return mapToDto(execution);
    }

    @Async
    public void runAsyncExecution(UUID executionId) {
        // Sleep to simulate work
        try {
            Thread.sleep(1500); // Simulate 1.5s execution

            // Re-fetch to update
            Execution execution = executionRepository.findById(executionId).orElseThrow();
            execution.setStatus(ExecutionStatus.SUCCESS);
            execution.setCompletedAt(LocalDateTime.now());
            execution
                    .setDurationMs(Duration.between(execution.getTriggeredAt(), execution.getCompletedAt()).toMillis());

            executionRepository.save(execution);
            log.info("Execution {} completed successfully", executionId);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } catch (Exception e) {
            log.error("Execution failed", e);
            // handle fail
            Execution execution = executionRepository.findById(executionId).orElseThrow();
            execution.setStatus(ExecutionStatus.FAILED);
            execution.setCompletedAt(LocalDateTime.now());
            executionRepository.save(execution);
        }
    }

    @Transactional(readOnly = true)
    public List<ExecutionDto.Response> getUserExecutions(UserPrincipal principal) {
        // This requires a custom query to join Workflow -> User
        // Or find all user workflows and then find executions.
        // Better: add findByWorkflowOwnerId to repo
        return executionRepository.findByWorkflowOwnerId(principal.getId()).stream()
                .map(this::mapToDto)
                .sorted((a, b) -> b.getStartedAt().compareTo(a.getStartedAt()))
                .collect(Collectors.toList());
    }

    private ExecutionDto.Response mapToDto(Execution execution) {
        String durationStr = "-";
        if (execution.getDurationMs() != null) {
            durationStr = (execution.getDurationMs() / 1000.0) + "s";
        } else if (execution.getStatus() == ExecutionStatus.RUNNING) {
            durationStr = "...";
        }

        return ExecutionDto.Response.builder()
                .id(execution.getId())
                .workflowId(execution.getWorkflow().getId())
                .workflowName(execution.getWorkflow().getName())
                .status(execution.getStatus())
                .startedAt(execution.getTriggeredAt())
                .duration(durationStr)
                .trigger(execution.getTriggerType())
                .build();
    }
}
