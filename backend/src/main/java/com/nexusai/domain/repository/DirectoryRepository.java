package com.nexusai.domain.repository;

import com.nexusai.domain.model.Directory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DirectoryRepository extends JpaRepository<Directory, UUID> {
    List<Directory> findByWorkspace_IdAndParentIsNullOrderBySortOrder(UUID workspaceId);
    List<Directory> findByParent_IdOrderBySortOrder(UUID parentId);
    List<Directory> findByWorkspace_IdOrderBySortOrder(UUID workspaceId);
    long countByWorkspace_Id(UUID workspaceId);
}
