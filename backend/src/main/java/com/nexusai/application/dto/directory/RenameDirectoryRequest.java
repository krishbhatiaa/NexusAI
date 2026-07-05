package com.nexusai.application.dto.directory;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RenameDirectoryRequest {
    @NotBlank @Size(max = 200)
    private String name;
}
