package com.nexusai.presentation.controller;

import com.nexusai.application.dto.directory.CreateDirectoryRequest;
import com.nexusai.application.dto.directory.DirectoryResponse;
import com.nexusai.application.dto.directory.RenameDirectoryRequest;
import com.nexusai.application.usecase.directory.DirectoryUseCase;
import com.nexusai.domain.model.User;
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

@RestController
@RequestMapping("/v1/directories")
@RequiredArgsConstructor
@Tag(name = "Directories")
@SecurityRequirement(name = "bearerAuth")
public class DirectoryController {

    private final DirectoryUseCase directoryUseCase;

    @PostMapping
    @Operation(summary = "Create a directory/folder")
    public ResponseEntity<DirectoryResponse> create(
        @Valid @RequestBody CreateDirectoryRequest request,
        @AuthenticationPrincipal User currentUser
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(directoryUseCase.create(request, currentUser.getId()));
    }

    @GetMapping("/tree/{workspaceId}")
    @Operation(summary = "Get directory tree for a workspace")
    public ResponseEntity<List<DirectoryResponse>> getTree(@PathVariable UUID workspaceId) {
        return ResponseEntity.ok(directoryUseCase.getTree(workspaceId));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a directory")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        directoryUseCase.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/rename")
    @Operation(summary = "Rename a directory")
    public ResponseEntity<DirectoryResponse> rename(
        @PathVariable UUID id,
        @Valid @RequestBody RenameDirectoryRequest request
    ) {
        return ResponseEntity.ok(directoryUseCase.rename(id, request.getName()));
    }
}
