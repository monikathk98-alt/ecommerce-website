package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.model.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public ApplicationRunner seedData() {
        return args -> {
            if (userRepository.count() == 0) {
                User admin = new User();
                admin.setName("Admin");
                admin.setEmail("admin@shop.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(User.Role.ADMIN);
                userRepository.save(admin);

                User verifier = new User();
                verifier.setName("Verifier");
                verifier.setEmail("verifier@shop.com");
                verifier.setPassword(passwordEncoder.encode("verify123"));
                verifier.setRole(User.Role.THIRD_PARTY_VERIFIER);
                userRepository.save(verifier);

                User customer = new User();
                customer.setName("Customer");
                customer.setEmail("customer@shop.com");
                customer.setPassword(passwordEncoder.encode("cust123"));
                customer.setRole(User.Role.CUSTOMER);
                customer.setWalletBalance(new BigDecimal("5000.00"));
                userRepository.save(customer);
            }

            if (productRepository.count() == 0) {
                List<Product> products = List.of(
                    makeProduct("iPhone 15 Pro", "Latest Apple smartphone with A17 Pro chip, 48MP camera, titanium design.", "29999", 10, "Electronics", 4.8),
                    makeProduct("Samsung Galaxy S24", "Android flagship with Snapdragon 8 Gen 3, 200MP camera, AI features.", "24999", 15, "Electronics", 4.7),
                    makeProduct("Sony WH-1000XM5", "Industry-leading noise cancelling wireless headphones with 30hr battery.", "9999", 20, "Electronics", 4.9),
                    makeProduct("Apple MacBook Air M2", "Supercharged by M2 chip, 13.6 inch Liquid Retina display, 18hr battery.", "89999", 8, "Laptops", 4.8),
                    makeProduct("Dell XPS 15", "15.6 inch OLED display, Intel Core i7, 16GB RAM, 512GB SSD.", "74999", 6, "Laptops", 4.6),
                    makeProduct("Nike Air Max 270", "Lightweight running shoes with Air Max cushioning, available in multiple colors.", "7999", 30, "Footwear", 4.5),
                    makeProduct("Adidas Ultraboost 23", "Premium running shoes with Boost midsole for energy return.", "8999", 25, "Footwear", 4.6),
                    makeProduct("Levi's 511 Slim Jeans", "Classic slim fit jeans in stretch denim, comfortable all-day wear.", "2999", 50, "Clothing", 4.4),
                    makeProduct("Allen Solly Formal Shirt", "Premium cotton formal shirt, wrinkle-free, perfect for office wear.", "1499", 40, "Clothing", 4.3),
                    makeProduct("Instant Pot Duo 7-in-1", "Electric pressure cooker, slow cooker, rice cooker, steamer all in one.", "5999", 12, "Kitchen", 4.7),
                    makeProduct("Philips Air Fryer", "Digital air fryer with 7 presets, 4.1L capacity, rapid air technology.", "4999", 18, "Kitchen", 4.5),
                    makeProduct("IKEA ALEX Desk", "Study/work desk with 2 drawers, white finish, 100x48 cm.", "8999", 10, "Furniture", 4.3),
                    makeProduct("Godrej Interio Chair", "Ergonomic office chair with lumbar support, adjustable height.", "6999", 15, "Furniture", 4.4),
                    makeProduct("Kindle Paperwhite", "6.8 inch display, adjustable warm light, waterproof, 10 weeks battery.", "9999", 22, "Books & Gadgets", 4.8),
                    makeProduct("Boat Airdopes 141", "True wireless earbuds with 42hr total playback, ENx technology.", "1299", 60, "Electronics", 4.2),
                    makeProduct("Whey Protein 2kg", "Optimum Nutrition Gold Standard 100% Whey, 24g protein per serving.", "3499", 35, "Health & Fitness", 4.7),
                    makeProduct("Yoga Mat Premium", "6mm thick non-slip yoga mat with carrying strap, eco-friendly material.", "999", 45, "Health & Fitness", 4.5),
                    makeProduct("Harry Potter Box Set", "Complete 7-book collection by J.K. Rowling, hardcover edition.", "2499", 20, "Books & Gadgets", 4.9),
                    makeProduct("Prestige Pressure Cooker 5L", "Aluminium pressure cooker with safety valve, ISI certified.", "1299", 30, "Kitchen", 4.4),
                    makeProduct("boAt Rockerz 450", "Bluetooth on-ear headphones with 15hr battery, 40mm drivers.", "1499", 40, "Electronics", 4.3)
                );
                productRepository.saveAll(products);
            }
        };
    }

    private Product makeProduct(String name, String desc, String price, int stock, String category, double rating) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setPrice(new BigDecimal(price));
        p.setStockQuantity(stock);
        p.setCategory(category);
        p.setAverageRating(rating);
        p.setImageUrl(null); // no image — will show bold text placeholder
        return p;
    }
}
