package com.nexusai.application.usecase.workflow;

import com.nexusai.application.dto.workflow.CreateWorkflowRequest;
import com.nexusai.application.dto.workflow.WorkflowResponse;
import com.nexusai.domain.exception.ResourceNotFoundException;
import com.nexusai.domain.model.Directory;
import com.nexusai.domain.model.User;
import com.nexusai.domain.model.Workflow;
import com.nexusai.domain.model.Workspace;
import com.nexusai.domain.repository.DirectoryRepository;
import com.nexusai.domain.repository.UserRepository;
import com.nexusai.domain.repository.WorkflowRepository;
import com.nexusai.domain.repository.WorkspaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CreateWorkflowUseCase {

    private final WorkflowRepository workflowRepository;
    private final WorkspaceRepository workspaceRepository;
    private final UserRepository userRepository;
    private final DirectoryRepository directoryRepository;

    @Transactional
    public WorkflowResponse execute(CreateWorkflowRequest request, UUID userId) {
        Workspace workspace = workspaceRepository.findById(request.getWorkspaceId())
            .orElseThrow(() -> new ResourceNotFoundException("Workspace", request.getWorkspaceId().toString()));

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", userId.toString()));

        Directory directory = null;
        if (request.getDirectoryId() != null) {
            directory = directoryRepository.findById(request.getDirectoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Directory", request.getDirectoryId().toString()));
        }

        Map<String, Object> definition = request.getDefinition() != null
            ? request.getDefinition()
            : Map.of("nodes", new java.util.ArrayList<>(), "edges", new java.util.ArrayList<>());

        Workflow workflow = Workflow.builder()
            .name(request.getName())
            .description(request.getDescription())
            .workspace(workspace)
            .directory(directory)
            .createdBy(user)
            .definition(definition)
            .version(1)
            .build();

        workflow = workflowRepository.save(workflow);

        return toResponse(workflow);
    }

    public static WorkflowResponse toResponse(Workflow w) {
        return WorkflowResponse.builder()
            .id(w.getId())
            .name(w.getName())
            .description(w.getDescription())
            .status(w.getStatus())
            .definition(w.getDefinition())
            .workspaceId(w.getWorkspace().getId())
            .directoryId(w.getDirectory() != null ? w.getDirectory().getId() : null)
            .createdById(w.getCreatedBy().getId())
            .version(w.getVersion())
            .createdAt(w.getCreatedAt())
            .updatedAt(w.getUpdatedAt())
            .build();
    }
}
