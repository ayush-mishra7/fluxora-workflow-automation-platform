package com.fluxora.platform.execution.dto;

import com.fluxora.platform.execution.domain.ExecutionStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

public class ExecutionDto {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private UUID id;
        private UUID workflowId;
        private String workflowName;
        private ExecutionStatus status;
        private LocalDateTime startedAt;
        private String duration; // e.g. "1.2s"
        private String trigger;
    }
}
