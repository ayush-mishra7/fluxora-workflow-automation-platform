package com.fluxora.platform.execution.repository;

import com.fluxora.platform.execution.domain.Execution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ExecutionRepository extends JpaRepository<Execution, UUID> {
    List<Execution> findByWorkflowId(UUID workflowId);

    List<Execution> findByWorkflowOwnerId(UUID userId); // Requires query or join
}
