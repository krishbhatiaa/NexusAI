package com.nexusai.application.usecase.workspace;

import com.nexusai.application.dto.workspace.CreateWorkspaceRequest;
import com.nexusai.application.dto.workspace.WorkspaceResponse;
import com.nexusai.domain.exception.DuplicateResourceException;
import com.nexusai.domain.exception.ResourceNotFoundException;
import com.nexusai.domain.model.User;
import com.nexusai.domain.model.Workspace;
import com.nexusai.domain.repository.UserRepository;
import com.nexusai.domain.repository.WorkspaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CreateWorkspaceUseCase {

    private final WorkspaceRepository workspaceRepository;
    private final UserRepository userRepository;

    @Transactional
    public WorkspaceResponse execute(CreateWorkspaceRequest request, UUID ownerId) {
        if (workspaceRepository.existsBySlug(request.getSlug())) {
            throw new DuplicateResourceException("Workspace slug already taken: " + request.getSlug());
        }

        User owner = userRepository.findById(ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("User", ownerId.toString()));

        Workspace workspace = Workspace.builder()
            .name(request.getName())
            .description(request.getDescription())
            .slug(request.getSlug())
            .owner(owner)
            .build();

        workspace = workspaceRepository.save(workspace);

        return WorkspaceResponse.builder()
            .id(workspace.getId())
            .name(workspace.getName())
            .description(workspace.getDescription())
            .slug(workspace.getSlug())
            .ownerId(owner.getId())
            .createdAt(workspace.getCreatedAt())
            .build();
    }
}
