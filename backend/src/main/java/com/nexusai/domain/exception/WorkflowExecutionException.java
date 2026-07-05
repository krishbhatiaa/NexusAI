package com.nexusai.domain.exception;

import org.springframework.http.HttpStatus;

public class WorkflowExecutionException extends NexusAiException {
    public WorkflowExecutionException(String message) {
        super("WORKFLOW_EXECUTION_FAILED", message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
