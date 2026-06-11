package com.ecommerce.service;

import com.ecommerce.model.*;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final UserRepository userRepository;
    private final WalletTransactionRepository walletTransactionRepository;

    public BigDecimal getBalance(String email) {
        return getUser(email).getWalletBalance();
    }

    @Transactional
    public BigDecimal addMoney(String email, BigDecimal amount) {
        User user = getUser(email);
        user.setWalletBalance(user.getWalletBalance().add(amount));
        userRepository.save(user);
        saveTransaction(user, amount, WalletTransaction.TransactionType.CREDIT, "Money added to wallet");
        return user.getWalletBalance();
    }

    @Transactional
    public void deduct(User user, BigDecimal amount, String description) {
        user.setWalletBalance(user.getWalletBalance().subtract(amount));
        userRepository.save(user);
        saveTransaction(user, amount, WalletTransaction.TransactionType.DEBIT, description);
    }

    @Transactional
    public void refund(User user, BigDecimal amount, String description) {
        user.setWalletBalance(user.getWalletBalance().add(amount));
        userRepository.save(user);
        saveTransaction(user, amount, WalletTransaction.TransactionType.REFUND, description);
    }

    public List<WalletTransaction> getTransactions(String email) {
        return walletTransactionRepository.findByUserOrderByCreatedAtDesc(getUser(email));
    }

    private void saveTransaction(User user, BigDecimal amount, WalletTransaction.TransactionType type, String desc) {
        WalletTransaction tx = new WalletTransaction();
        tx.setUser(user);
        tx.setAmount(amount);
        tx.setType(type);
        tx.setDescription(desc);
        walletTransactionRepository.save(tx);
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }
}
