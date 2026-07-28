package com.inventory.ims.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoryDto {
    private Long id;

    @NotBlank(message = "Category name is mandatory")
    private String name;

    private String description;
}
