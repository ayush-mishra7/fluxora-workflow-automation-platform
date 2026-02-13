package com.fluxora.platform.workflow.dto;

import com.fluxora.platform.workflow.domain.WorkflowStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

public class WorkflowDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Request {
        @jakarta.validation.constraints.NotBlank
        private String name;
        private String description;
        private Map<String, Object> definition;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private UUID id;
        private String name;
        private String description;
        private WorkflowStatus status;
        private Map<String, Object> definition;
        private Integer stepsCount; // Or calculate from definition
        private LocalDateTime lastRun; // Need to fetch from executions
        private Integer successRate; // Need to fetch
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
