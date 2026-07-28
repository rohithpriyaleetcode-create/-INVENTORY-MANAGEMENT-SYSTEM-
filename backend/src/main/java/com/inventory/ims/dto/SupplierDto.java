package com.inventory.ims.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SupplierDto {
    private Long id;

    @NotBlank(message = "Supplier name is mandatory")
    private String name;

    private String contact;
    private String email;
    private String address;
}
