package com.nexusai.presentation.advice;

import com.nexusai.domain.exception.NexusAiException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

/**
 * GlobalExceptionHandler — Converts exceptions to consistent JSON error responses
 *
 * All API error responses follow this structure:
 * {
 *   "success": false,
 *   "error": {
 *     "code": "RESOURCE_NOT_FOUND",
 *     "message": "Workflow not found: abc-123",
 *     "details": {}   // optional field-level errors from validation
 *   },
 *   "timestamp": "2024-01-01T00:00:00Z"
 * }
 *
 * This consistency means frontend code only needs one error handling pattern.
 */
@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    @ExceptionHandler(NexusAiException.class)
    public ResponseEntity<Map<String, Object>> handleNexusAiException(NexusAiException ex) {
        log.warn("Domain exception: {} - {}", ex.getErrorCode(), ex.getMessage());
        return ResponseEntity.status(ex.getHttpStatus()).body(errorBody(ex.getErrorCode(), ex.getMessage(), null));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            fieldErrors.put(error.getField(), error.getDefaultMessage());
        }
        return ResponseEntity.badRequest().body(errorBody("VALIDATION_ERROR", "Request validation failed", fieldErrors));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneric(Exception ex) {
        log.error("Unhandled exception", ex);
        return ResponseEntity.internalServerError().body(errorBody("INTERNAL_ERROR", "An unexpected error occurred", null));
    }

    private Map<String, Object> errorBody(String code, String message, Map<String, String> details) {
        Map<String, Object> error = new HashMap<>();
        error.put("code", code);
        error.put("message", message);
        if (details != null) error.put("details", details);

        Map<String, Object> body = new HashMap<>();
        body.put("success", false);
        body.put("error", error);
        body.put("timestamp", Instant.now().toString());
        return body;
    }
}
