package com.nexusai.presentation.controller;

import com.nexusai.application.dto.workflow.CreateWorkflowRequest;
import com.nexusai.application.dto.workflow.ExecutionResponse;
import com.nexusai.application.dto.workflow.WorkflowResponse;
import com.nexusai.application.usecase.workflow.CreateWorkflowUseCase;
import com.nexusai.application.usecase.workflow.ExecuteWorkflowUseCase;
import com.nexusai.domain.exception.ResourceNotFoundException;
import com.nexusai.domain.model.Directory;
import com.nexusai.domain.model.User;
import com.nexusai.domain.model.Workflow;
import com.nexusai.domain.model.WorkflowExecution;
import com.nexusai.domain.repository.DirectoryRepository;
import com.nexusai.domain.repository.WorkflowExecutionRepository;
import com.nexusai.domain.repository.WorkflowRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/v1/workflows")
@RequiredArgsConstructor
@Tag(name = "Workflows")
@SecurityRequirement(name = "bearerAuth")
public class WorkflowController {

    private final CreateWorkflowUseCase createWorkflowUseCase;
    private final ExecuteWorkflowUseCase executeWorkflowUseCase;
    private final WorkflowRepository workflowRepository;
    private final WorkflowExecutionRepository executionRepository;
    private final DirectoryRepository directoryRepository;

    @GetMapping
    @Operation(summary = "List workflows, optionally filtered by directory")
    public ResponseEntity<List<WorkflowResponse>> list(
        @RequestParam UUID workspaceId,
        @RequestParam(required = false) UUID directoryId
    ) {
        List<Workflow> workflows;
        if (directoryId != null) {
            workflows = workflowRepository.findByWorkspace_IdAndDirectory_Id(workspaceId, directoryId);
        } else {
            workflows = workflowRepository.findByWorkspace_IdAndDirectoryIsNull(workspaceId);
        }
        return ResponseEntity.ok(workflows.stream().map(CreateWorkflowUseCase::toResponse).toList());
    }

    @PostMapping
    @Operation(summary = "Create a workflow")
    public ResponseEntity<WorkflowResponse> create(
        @Valid @RequestBody CreateWorkflowRequest request,
        @AuthenticationPrincipal User currentUser
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(createWorkflowUseCase.execute(request, currentUser.getId()));
    }

    @PatchMapping("/{id}/move")
    @Operation(summary = "Move workflow to a different directory")
    public ResponseEntity<WorkflowResponse> move(
        @PathVariable UUID id,
        @RequestBody Map<String, UUID> body
    ) {
        return workflowRepository.findById(id).map(workflow -> {
            UUID dirId = body.get("directoryId");
            if (dirId != null) {
                Directory dir = directoryRepository.findById(dirId)
                    .orElseThrow(() -> new ResourceNotFoundException("Directory", dirId.toString()));
                workflow.setDirectory(dir);
            } else {
                workflow.setDirectory(null);
            }
            return ResponseEntity.ok(CreateWorkflowUseCase.toResponse(workflowRepository.save(workflow)));
        }).orElseThrow(() -> new ResourceNotFoundException("Workflow", id.toString()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get workflow by ID")
    public ResponseEntity<WorkflowResponse> getById(@PathVariable UUID id) {
        return workflowRepository.findById(id)
            .map(CreateWorkflowUseCase::toResponse)
            .map(ResponseEntity::ok)
            .orElseThrow(() -> new ResourceNotFoundException("Workflow", id.toString()));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update workflow definition")
    public ResponseEntity<WorkflowResponse> update(
        @PathVariable UUID id,
        @RequestBody CreateWorkflowRequest request
    ) {
        return workflowRepository.findById(id).map(workflow -> {
            workflow.setName(request.getName());
            if (request.getDescription() != null) workflow.setDescription(request.getDescription());
            if (request.getDefinition() != null) workflow.setDefinition(request.getDefinition());
            workflow.setVersion(workflow.getVersion() + 1);
            return ResponseEntity.ok(CreateWorkflowUseCase.toResponse(workflowRepository.save(workflow)));
        }).orElseThrow(() -> new ResourceNotFoundException("Workflow", id.toString()));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete workflow")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        if (!workflowRepository.existsById(id)) {
            throw new ResourceNotFoundException("Workflow", id.toString());
        }
        workflowRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/execute")
    @Operation(summary = "Execute a workflow")
    public ResponseEntity<ExecutionResponse> execute(
        @PathVariable UUID id,
        @AuthenticationPrincipal User currentUser
    ) {
        return ResponseEntity.status(HttpStatus.ACCEPTED)
            .body(executeWorkflowUseCase.startExecution(id, currentUser.getId()));
    }

    @GetMapping("/{id}/executions")
    @Operation(summary = "List executions for a workflow")
    public ResponseEntity<Page<ExecutionResponse>> executions(
        @PathVariable UUID id,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        Page<ExecutionResponse> result = executionRepository
            .findByWorkflow_Id(id, PageRequest.of(page, size, Sort.by("startedAt").descending()))
            .map(ExecuteWorkflowUseCase::toResponse);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/executions/{execId}")
    @Operation(summary = "Get execution details")
    public ResponseEntity<ExecutionResponse> getExecution(@PathVariable UUID execId) {
        return executionRepository.findById(execId)
            .map(ExecuteWorkflowUseCase::toResponse)
            .map(ResponseEntity::ok)
            .orElseThrow(() -> new ResourceNotFoundException("Execution", execId.toString()));
    }
}
