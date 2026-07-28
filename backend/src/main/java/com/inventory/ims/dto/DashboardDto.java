package com.inventory.ims.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class DashboardDto {
    private Long totalProducts;
    private Long totalCategories;
    private Long totalSuppliers;
    private BigDecimal totalStockValue;
    private List<StockTransactionDto> recentTransactions;
}
