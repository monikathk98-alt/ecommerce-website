package com.ecommerce.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(length = 2000)
    private String description;

    @Column(precision = 15, scale = 2)
    private BigDecimal price;

    private Integer stockQuantity = 0;
    private String category;

    @Column(columnDefinition = "TEXT")
    private String imageUrl = "/assets/images/default-product.svg";

    private Double averageRating = 0.0;

    private LocalDateTime createdAt = LocalDateTime.now();
}
