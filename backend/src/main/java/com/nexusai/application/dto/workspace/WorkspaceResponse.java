package com.nexusai.application.dto.workspace;

import lombok.Builder;
import lombok.Data;
import java.time.Instant;
import java.util.UUID;

@Data
@Builder
public class WorkspaceResponse {
    private UUID id;
    private String name;
    private String description;
    private String slug;
    private UUID ownerId;
    private Instant createdAt;
}
