package com.nexusai.domain.exception;

import org.springframework.http.HttpStatus;

public class ResourceNotFoundException extends NexusAiException {
    public ResourceNotFoundException(String resourceType, String identifier) {
        super("RESOURCE_NOT_FOUND",
              resourceType + " not found: " + identifier,
              HttpStatus.NOT_FOUND);
    }
}
