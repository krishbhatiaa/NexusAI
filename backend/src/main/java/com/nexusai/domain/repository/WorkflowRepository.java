package com.nexusai.domain.repository;

import com.nexusai.domain.model.Workflow;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface WorkflowRepository extends JpaRepository<Workflow, UUID> {
    Page<Workflow> findByWorkspace_Id(UUID workspaceId, Pageable pageable);
    long countByWorkspace_Id(UUID workspaceId);
    List<Workflow> findByDirectory_Id(UUID directoryId);
    List<Workflow> findByWorkspace_IdAndDirectoryIsNull(UUID workspaceId);
    List<Workflow> findByWorkspace_IdAndDirectory_Id(UUID workspaceId, UUID directoryId);
}
