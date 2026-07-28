package com.inventory.ims.controller;

import com.inventory.ims.dto.DashboardDto;
import com.inventory.ims.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/valuation")
    public ResponseEntity<BigDecimal> getStockValuation() {
        return ResponseEntity.ok(reportService.getStockValuation());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardDto> getDashboardSummary() {
        return ResponseEntity.ok(reportService.getDashboardSummary());
    }
}
