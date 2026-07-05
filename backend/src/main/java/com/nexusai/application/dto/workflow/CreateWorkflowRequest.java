package com.nexusai.application.dto.workflow;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;
import java.util.Map;
import java.util.UUID;

@Data
public class CreateWorkflowRequest {
    @NotBlank @Size(min = 1, max = 200)
    private String name;

    @Size(max = 1000)
    private String description;

    @NotNull
    private UUID workspaceId;

    private UUID directoryId;

    private Map<String, Object> definition;
}
