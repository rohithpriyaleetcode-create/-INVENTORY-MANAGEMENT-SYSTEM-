package com.inventory.ims.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class StockTransactionDto {
    private Long id;
    private Long productId;
    private String transactionType;
    private Integer quantity;
    private String remarks;
    private LocalDateTime transactionDate;
}
