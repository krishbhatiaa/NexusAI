package com.nexusai.application.dto.workflow;

import com.nexusai.domain.model.Workflow;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

@Data
@Builder
public class WorkflowResponse {
    private UUID id;
    private String name;
    private String description;
    private Workflow.WorkflowStatus status;
    private Map<String, Object> definition;
    private UUID workspaceId;
    private UUID directoryId;
    private UUID createdById;
    private Integer version;
    private Instant createdAt;
    private Instant updatedAt;
}
