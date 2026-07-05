package com.nexusai.application.usecase.directory;

import com.nexusai.application.dto.directory.DirectoryResponse;
import com.nexusai.application.dto.directory.CreateDirectoryRequest;
import com.nexusai.domain.exception.DuplicateResourceException;
import com.nexusai.domain.exception.ResourceNotFoundException;
import com.nexusai.domain.model.Directory;
import com.nexusai.domain.model.User;
import com.nexusai.domain.model.Workspace;
import com.nexusai.domain.repository.DirectoryRepository;
import com.nexusai.domain.repository.UserRepository;
import com.nexusai.domain.repository.WorkspaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DirectoryUseCase {

    private final DirectoryRepository directoryRepository;
    private final WorkspaceRepository workspaceRepository;
    private final UserRepository userRepository;

    @Transactional
    public DirectoryResponse create(CreateDirectoryRequest request, UUID userId) {
        Workspace workspace = workspaceRepository.findById(request.getWorkspaceId())
            .orElseThrow(() -> new ResourceNotFoundException("Workspace", request.getWorkspaceId().toString()));
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", userId.toString()));

        Directory parent = null;
        if (request.getParentId() != null) {
            parent = directoryRepository.findById(request.getParentId())
                .orElseThrow(() -> new ResourceNotFoundException("Directory", request.getParentId().toString()));
        }

        Directory dir = Directory.builder()
            .name(request.getName())
            .parent(parent)
            .workspace(workspace)
            .createdBy(user)
            .sortOrder(request.getSortOrder() != null ? request.getSortOrder() : 0)
            .build();

        dir = directoryRepository.save(dir);
        return toResponse(dir);
    }

    @Transactional(readOnly = true)
    public List<DirectoryResponse> getTree(UUID workspaceId) {
        List<Directory> roots = directoryRepository.findByWorkspace_IdAndParentIsNullOrderBySortOrder(workspaceId);
        return roots.stream().map(this::toTreeResponse).toList();
    }

    private DirectoryResponse toTreeResponse(Directory dir) {
        List<Directory> children = directoryRepository.findByParent_IdOrderBySortOrder(dir.getId());
        return DirectoryResponse.builder()
            .id(dir.getId())
            .name(dir.getName())
            .parentId(dir.getParent() != null ? dir.getParent().getId() : null)
            .workspaceId(dir.getWorkspace().getId())
            .createdById(dir.getCreatedBy().getId())
            .sortOrder(dir.getSortOrder())
            .createdAt(dir.getCreatedAt())
            .children(children.stream().map(this::toTreeResponse).toList())
            .build();
    }

    @Transactional
    public void delete(UUID id) {
        if (!directoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Directory", id.toString());
        }
        directoryRepository.deleteById(id);
    }

    @Transactional
    public DirectoryResponse rename(UUID id, String newName) {
        Directory dir = directoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Directory", id.toString()));
        dir.setName(newName);
        dir = directoryRepository.save(dir);
        return toResponse(dir);
    }

    public static DirectoryResponse toResponse(Directory dir) {
        return DirectoryResponse.builder()
            .id(dir.getId())
            .name(dir.getName())
            .parentId(dir.getParent() != null ? dir.getParent().getId() : null)
            .workspaceId(dir.getWorkspace().getId())
            .createdById(dir.getCreatedBy().getId())
            .sortOrder(dir.getSortOrder())
            .createdAt(dir.getCreatedAt())
            .children(List.of())
            .build();
    }
}
