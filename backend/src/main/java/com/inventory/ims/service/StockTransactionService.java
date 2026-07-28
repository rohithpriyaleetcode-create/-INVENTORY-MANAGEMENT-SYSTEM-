package com.inventory.ims.service;

import com.inventory.ims.dto.StockRequestDto;
import com.inventory.ims.dto.StockTransactionDto;
import com.inventory.ims.entity.Product;
import com.inventory.ims.entity.StockTransaction;
import com.inventory.ims.entity.TransactionType;
import com.inventory.ims.exception.ResourceNotFoundException;
import com.inventory.ims.repository.ProductRepository;
import com.inventory.ims.repository.StockTransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StockTransactionService {

    private final StockTransactionRepository stockTransactionRepository;
    private final ProductRepository productRepository;

    @Transactional
    public StockTransactionDto recordStockIn(StockRequestDto request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + request.getProductId()));
        
        product.setQuantityInStock(product.getQuantityInStock() + request.getQuantity());
        productRepository.save(product);

        StockTransaction transaction = new StockTransaction();
        transaction.setProduct(product);
        transaction.setType(TransactionType.IN);
        transaction.setQuantity(request.getQuantity());
        transaction.setRemarks(request.getRemarks());
        
        StockTransaction savedTransaction = stockTransactionRepository.save(transaction);
        return mapToDto(savedTransaction);
    }

    @Transactional
    public StockTransactionDto recordStockOut(StockRequestDto request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + request.getProductId()));
        
        if (product.getQuantityInStock() < request.getQuantity()) {
            throw new IllegalArgumentException("Insufficient stock for product ID: " + product.getId());
        }

        product.setQuantityInStock(product.getQuantityInStock() - request.getQuantity());
        productRepository.save(product);

        StockTransaction transaction = new StockTransaction();
        transaction.setProduct(product);
        transaction.setType(TransactionType.OUT);
        transaction.setQuantity(request.getQuantity());
        transaction.setRemarks(request.getRemarks());
        
        StockTransaction savedTransaction = stockTransactionRepository.save(transaction);
        return mapToDto(savedTransaction);
    }

    public List<StockTransactionDto> getTransactionHistory(Long productId) {
        return stockTransactionRepository.findByProductIdOrderByTransactionDateDesc(productId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private StockTransactionDto mapToDto(StockTransaction transaction) {
        StockTransactionDto dto = new StockTransactionDto();
        dto.setId(transaction.getId());
        dto.setProductId(transaction.getProduct().getId());
        dto.setTransactionType(transaction.getType().name());
        dto.setQuantity(transaction.getQuantity());
        dto.setRemarks(transaction.getRemarks());
        dto.setTransactionDate(transaction.getTransactionDate());
        return dto;
    }
}
