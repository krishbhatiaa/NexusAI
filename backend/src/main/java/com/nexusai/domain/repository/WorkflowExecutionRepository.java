package com.nexusai.domain.repository;

import com.nexusai.domain.model.WorkflowExecution;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface WorkflowExecutionRepository extends JpaRepository<WorkflowExecution, UUID> {
    Page<WorkflowExecution> findByWorkflow_Id(UUID workflowId, Pageable pageable);
    long countByWorkflow_IdAndStatus(UUID workflowId, WorkflowExecution.ExecutionStatus status);
}
