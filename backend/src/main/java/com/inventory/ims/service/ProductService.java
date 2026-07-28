package com.inventory.ims.service;

import com.inventory.ims.dto.ProductDto;
import com.inventory.ims.entity.Category;
import com.inventory.ims.entity.Product;
import com.inventory.ims.entity.Supplier;
import com.inventory.ims.exception.ResourceNotFoundException;
import com.inventory.ims.repository.CategoryRepository;
import com.inventory.ims.repository.ProductRepository;
import com.inventory.ims.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    public List<ProductDto> getAllProducts() {
        return productRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public ProductDto getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapToDto(product);
    }

    public ProductDto createProduct(ProductDto productDto) {
        if(productRepository.findBySku(productDto.getSku()).isPresent()) {
            throw new IllegalArgumentException("Product with SKU " + productDto.getSku() + " already exists");
        }

        Category category = categoryRepository.findById(productDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        Supplier supplier = supplierRepository.findById(productDto.getSupplierId())
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));

        Product product = new Product();
        product.setName(productDto.getName());
        product.setSku(productDto.getSku());
        product.setCategory(category);
        product.setSupplier(supplier);
        product.setUnitPrice(productDto.getUnitPrice());
        product.setQuantityInStock(productDto.getQuantityInStock());
        product.setReorderLevel(productDto.getReorderLevel());

        Product savedProduct = productRepository.save(product);
        return mapToDto(savedProduct);
    }

    public ProductDto updateProduct(Long id, ProductDto productDto) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        if (!product.getSku().equals(productDto.getSku()) && 
            productRepository.findBySku(productDto.getSku()).isPresent()) {
            throw new IllegalArgumentException("Product with SKU " + productDto.getSku() + " already exists");
        }

        Category category = categoryRepository.findById(productDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        Supplier supplier = supplierRepository.findById(productDto.getSupplierId())
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));

        product.setName(productDto.getName());
        product.setSku(productDto.getSku());
        product.setCategory(category);
        product.setSupplier(supplier);
        product.setUnitPrice(productDto.getUnitPrice());
        product.setQuantityInStock(productDto.getQuantityInStock());
        product.setReorderLevel(productDto.getReorderLevel());

        Product updatedProduct = productRepository.save(product);
        return mapToDto(updatedProduct);
    }

    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        productRepository.delete(product);
    }

    public List<ProductDto> getLowStockProducts() {
        return productRepository.findLowStockProducts().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private ProductDto mapToDto(Product product) {
        ProductDto dto = new ProductDto();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setSku(product.getSku());
        dto.setCategoryId(product.getCategory().getId());
        dto.setSupplierId(product.getSupplier().getId());
        dto.setUnitPrice(product.getUnitPrice());
        dto.setQuantityInStock(product.getQuantityInStock());
        dto.setReorderLevel(product.getReorderLevel());
        dto.setCreatedAt(product.getCreatedAt());
        dto.setUpdatedAt(product.getUpdatedAt());
        return dto;
    }
}
