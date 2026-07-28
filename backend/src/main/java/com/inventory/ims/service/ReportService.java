package com.inventory.ims.service;

import com.inventory.ims.dto.DashboardDto;
import com.inventory.ims.dto.StockTransactionDto;
import com.inventory.ims.entity.Product;
import com.inventory.ims.entity.StockTransaction;
import com.inventory.ims.repository.CategoryRepository;
import com.inventory.ims.repository.ProductRepository;
import com.inventory.ims.repository.StockTransactionRepository;
import com.inventory.ims.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final StockTransactionRepository stockTransactionRepository;

    public BigDecimal getStockValuation() {
        return productRepository.findAll().stream()
                .map(p -> p.getUnitPrice().multiply(BigDecimal.valueOf(p.getQuantityInStock())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public DashboardDto getDashboardSummary() {
        long totalProducts = productRepository.count();
        long totalCategories = categoryRepository.count();
        long totalSuppliers = supplierRepository.count();
        BigDecimal totalStockValue = getStockValuation();

        List<StockTransaction> recentEntities = stockTransactionRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "transactionDate"))
        ).getContent();

        List<StockTransactionDto> recentTransactions = recentEntities.stream().map(t -> {
            StockTransactionDto dto = new StockTransactionDto();
            dto.setId(t.getId());
            dto.setProductId(t.getProduct().getId());
            dto.setTransactionType(t.getType().name());
            dto.setQuantity(t.getQuantity());
            dto.setRemarks(t.getRemarks());
            dto.setTransactionDate(t.getTransactionDate());
            return dto;
        }).collect(Collectors.toList());

        return DashboardDto.builder()
                .totalProducts(totalProducts)
                .totalCategories(totalCategories)
                .totalSuppliers(totalSuppliers)
                .totalStockValue(totalStockValue)
                .recentTransactions(recentTransactions)
                .build();
    }
}
