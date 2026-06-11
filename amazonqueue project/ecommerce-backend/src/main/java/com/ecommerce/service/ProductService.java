package com.ecommerce.service;

import com.ecommerce.dto.ProductDTO;
import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public List<Product> searchProducts(String search, String category, BigDecimal minPrice, BigDecimal maxPrice) {
        return productRepository.searchProducts(search, category, minPrice, maxPrice);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getById(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public Product create(ProductDTO dto) {
        Product p = new Product();
        mapDtoToProduct(dto, p);
        return productRepository.save(p);
    }

    public Product update(Long id, ProductDTO dto) {
        Product p = getById(id);
        mapDtoToProduct(dto, p);
        return productRepository.save(p);
    }

    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    private void mapDtoToProduct(ProductDTO dto, Product p) {
        p.setName(dto.getName());
        p.setDescription(dto.getDescription());
        p.setPrice(dto.getPrice());
        p.setStockQuantity(dto.getStockQuantity());
        p.setCategory(dto.getCategory());
        if (dto.getImageUrl() != null && !dto.getImageUrl().isBlank()) {
            p.setImageUrl(dto.getImageUrl());
        }
        if (dto.getAverageRating() != null) {
            p.setAverageRating(dto.getAverageRating());
        }
    }
}
