package com.inventory.ims.controller;

import com.inventory.ims.dto.StockRequestDto;
import com.inventory.ims.dto.StockTransactionDto;
import com.inventory.ims.service.StockTransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockTransactionService stockService;

    @PostMapping("/in")
    public ResponseEntity<StockTransactionDto> stockIn(@Valid @RequestBody StockRequestDto request) {
        return new ResponseEntity<>(stockService.recordStockIn(request), HttpStatus.CREATED);
    }

    @PostMapping("/out")
    public ResponseEntity<StockTransactionDto> stockOut(@Valid @RequestBody StockRequestDto request) {
        return new ResponseEntity<>(stockService.recordStockOut(request), HttpStatus.CREATED);
    }

    @GetMapping("/history/{productId}")
    public ResponseEntity<List<StockTransactionDto>> getTransactionHistory(@PathVariable Long productId) {
        return ResponseEntity.ok(stockService.getTransactionHistory(productId));
    }
}
