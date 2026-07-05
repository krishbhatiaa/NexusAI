package com.nexusai.application.dto.directory;

import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class DirectoryResponse {
    private UUID id;
    private String name;
    private UUID parentId;
    private UUID workspaceId;
    private UUID createdById;
    private Integer sortOrder;
    private Instant createdAt;
    private List<DirectoryResponse> children;
}
