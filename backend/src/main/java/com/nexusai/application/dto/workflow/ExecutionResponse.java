package com.nexusai.application.dto.workflow;

import com.nexusai.domain.model.WorkflowExecution;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
@Builder
public class ExecutionResponse {
    private UUID id;
    private UUID workflowId;
    private WorkflowExecution.ExecutionStatus status;
    private Instant startedAt;
    private Instant completedAt;
    private String errorMessage;
    private List<Map<String, Object>> logs;
    private Map<String, Object> output;
}
