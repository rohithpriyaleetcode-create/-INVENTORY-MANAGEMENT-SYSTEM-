package com.inventory.ims.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public Map<String, String> home() {
        return Map.of(
            "status", "UP",
            "message", "Inventory Management System Backend API is running successfully!",
            "swaggerUi", "http://localhost:8080/swagger-ui/index.html",
            "apiDocs", "http://localhost:8080/v3/api-docs"
        );
    }
}
