package com.ecommerce.controller;

import com.ecommerce.model.WalletTransaction;
import com.ecommerce.service.WalletService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;

    @GetMapping("/balance")
    public ResponseEntity<Map<String, BigDecimal>> getBalance(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of("balance", walletService.getBalance(user.getUsername())));
    }

    @PostMapping("/add")
    public ResponseEntity<Map<String, BigDecimal>> addMoney(@AuthenticationPrincipal UserDetails user,
                                                             @RequestBody Map<String, BigDecimal> body) {
        BigDecimal newBalance = walletService.addMoney(user.getUsername(), body.get("amount"));
        return ResponseEntity.ok(Map.of("balance", newBalance));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<WalletTransaction>> getTransactions(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(walletService.getTransactions(user.getUsername()));
    }
}
