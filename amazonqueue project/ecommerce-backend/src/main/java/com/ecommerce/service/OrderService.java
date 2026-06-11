package com.ecommerce.service;

import com.ecommerce.dto.OrderDTO;
import com.ecommerce.model.*;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final WalletService walletService;

    @Transactional
    public OrderDTO placeOrder(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        List<CartItem> cartItems = cartItemRepository.findByUser(user);
        if (cartItems.isEmpty()) throw new RuntimeException("Cart is empty");

        BigDecimal total = cartItems.stream()
                .map(i -> i.getProduct().getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (user.getWalletBalance().compareTo(total) < 0) {
            throw new RuntimeException("Insufficient wallet balance. Please add money.");
        }

        Order order = new Order();
        order.setCustomer(user);
        order.setTotalAmount(total);
        order.setStatus(Order.OrderStatus.PLACED);

        List<OrderItem> items = cartItems.stream().map(ci -> {
            OrderItem oi = new OrderItem();
            oi.setOrder(order);
            oi.setProduct(ci.getProduct());
            oi.setQuantity(ci.getQuantity());
            oi.setPriceAtOrder(ci.getProduct().getPrice());
            return oi;
        }).collect(Collectors.toList());

        order.setOrderItems(items);
        orderRepository.save(order);

        walletService.deduct(user, total, "Order #" + order.getId() + " placed");
        cartItemRepository.deleteByUser(user);

        return toDTO(order);
    }

    public List<OrderDTO> getMyOrders(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByCustomerOrderByCreatedAtDesc(user).stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public OrderDTO getOrderById(Long id) {
        return toDTO(orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found")));
    }

    @Transactional
    public OrderDTO updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(Order.OrderStatus.valueOf(status));
        order.setUpdatedAt(LocalDateTime.now());
        return toDTO(orderRepository.save(order));
    }

    public OrderDTO toDTO(Order order) {
        OrderDTO dto = new OrderDTO();
        dto.setId(order.getId());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus().name());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setUpdatedAt(order.getUpdatedAt());
        dto.setCustomerName(order.getCustomer().getName());
        dto.setCustomerEmail(order.getCustomer().getEmail());
        if (order.getOrderItems() != null) {
            dto.setItems(order.getOrderItems().stream().map(oi -> {
                OrderDTO.OrderItemDTO itemDTO = new OrderDTO.OrderItemDTO();
                itemDTO.setId(oi.getId());
                itemDTO.setProductId(oi.getProduct().getId());
                itemDTO.setProductName(oi.getProduct().getName());
                itemDTO.setProductImageUrl(oi.getProduct().getImageUrl());
                itemDTO.setQuantity(oi.getQuantity());
                itemDTO.setPriceAtOrder(oi.getPriceAtOrder());
                return itemDTO;
            }).collect(Collectors.toList()));
        }
        return dto;
    }
}
