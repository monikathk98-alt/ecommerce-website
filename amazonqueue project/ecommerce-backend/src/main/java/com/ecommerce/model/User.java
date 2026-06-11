package com.ecommerce.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    private String contactNumber;

    @Enumerated(EnumType.STRING)
    private Role role;

    @Column(precision = 15, scale = 2)
    private BigDecimal walletBalance = BigDecimal.ZERO;

    public enum Role {
        CUSTOMER, ADMIN, THIRD_PARTY_VERIFIER
    }
}
