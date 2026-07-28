package com.inventory.ims.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class ProductDto {
    private Long id;

    @NotBlank(message = "Product name is mandatory")
    private String name;

    @NotBlank(message = "SKU is mandatory")
    private String sku;

    @NotNull(message = "Category ID is mandatory")
    private Long categoryId;

    @NotNull(message = "Supplier ID is mandatory")
    private Long supplierId;

    @NotNull(message = "Unit price is mandatory")
    @Min(value = 0, message = "Unit price must be non-negative")
    private BigDecimal unitPrice;

    @NotNull(message = "Quantity is mandatory")
    @Min(value = 0, message = "Quantity must be non-negative")
    private Integer quantityInStock;

    @NotNull(message = "Reorder level is mandatory")
    @Min(value = 0, message = "Reorder level must be non-negative")
    private Integer reorderLevel;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
