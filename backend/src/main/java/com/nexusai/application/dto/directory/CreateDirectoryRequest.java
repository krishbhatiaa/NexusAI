package com.nexusai.application.dto.directory;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.UUID;

@Data
public class CreateDirectoryRequest {
    @NotBlank @Size(max = 200)
    private String name;

    private UUID parentId;

    private UUID workspaceId;

    private Integer sortOrder;
}
