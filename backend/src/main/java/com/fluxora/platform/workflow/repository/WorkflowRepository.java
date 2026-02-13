package com.fluxora.platform.workflow.repository;

import com.fluxora.platform.workflow.domain.Workflow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface WorkflowRepository extends JpaRepository<Workflow, UUID> {
    List<Workflow> findByOwnerId(UUID ownerId);

    long countByOwnerId(UUID ownerId);
}
