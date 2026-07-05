package com.nexusai.presentation.controller;

import com.nexusai.application.dto.workspace.CreateWorkspaceRequest;
import com.nexusai.application.dto.workspace.WorkspaceResponse;
import com.nexusai.application.usecase.workspace.CreateWorkspaceUseCase;
import com.nexusai.domain.model.User;
import com.nexusai.domain.repository.WorkspaceRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/v1/workspaces")
@RequiredArgsConstructor
@Tag(name = "Workspaces")
@SecurityRequirement(name = "bearerAuth")
public class WorkspaceController {

    private final CreateWorkspaceUseCase createWorkspaceUseCase;
    private final WorkspaceRepository workspaceRepository;

    @PostMapping
    @Operation(summary = "Create a new workspace")
    public ResponseEntity<WorkspaceResponse> create(
        @Valid @RequestBody CreateWorkspaceRequest request,
        @AuthenticationPrincipal User currentUser
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(createWorkspaceUseCase.execute(request, currentUser.getId()));
    }

    @GetMapping
    @Operation(summary = "List workspaces for current user")
    public ResponseEntity<List<WorkspaceResponse>> list(@AuthenticationPrincipal User currentUser) {
        List<WorkspaceResponse> workspaces = workspaceRepository
            .findByOwner_Id(currentUser.getId())
            .stream()
            .map(w -> WorkspaceResponse.builder()
                .id(w.getId()).name(w.getName())
                .slug(w.getSlug()).ownerId(currentUser.getId())
                .createdAt(w.getCreatedAt()).build())
            .collect(Collectors.toList());
        return ResponseEntity.ok(workspaces);
    }
}
