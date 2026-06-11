package com.ecommerce.service;

import com.ecommerce.dto.ReturnRequestDTO;
import com.ecommerce.model.*;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReturnService {

    private final ReturnRequestRepository returnRequestRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final VerificationReportRepository verificationReportRepository;
    private final WalletService walletService;

    @Transactional
    public ReturnRequestDTO requestReturn(String email, Long orderId, String reason, String description) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Order order = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));
        if (order.getStatus() != Order.OrderStatus.DELIVERED) {
            throw new RuntimeException("Return can only be requested for delivered orders");
        }
        ReturnRequest rr = new ReturnRequest();
        rr.setOrder(order);
        rr.setCustomer(user);
        rr.setReason(reason);
        rr.setDescription(description);
        rr.setStatus(ReturnRequest.ReturnStatus.REQUESTED);
        returnRequestRepository.save(rr);

        order.setStatus(Order.OrderStatus.RETURN_REQUESTED);
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        return toDTO(rr);
    }

    public List<ReturnRequestDTO> getMyReturns(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return returnRequestRepository.findByCustomer(user).stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<ReturnRequestDTO> getAllReturns() {
        return returnRequestRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public ReturnRequestDTO getById(Long id) {
        return toDTO(returnRequestRepository.findById(id).orElseThrow(() -> new RuntimeException("Return not found")));
    }

    @Transactional
    public ReturnRequestDTO submitReport(Long returnId, String verifierEmail, String verificationStatus,
                                         String notes, String fileData, String fileName) {
        ReturnRequest rr = returnRequestRepository.findById(returnId)
                .orElseThrow(() -> new RuntimeException("Return not found"));
        User verifier = userRepository.findByEmail(verifierEmail).orElseThrow(() -> new RuntimeException("User not found"));

        VerificationReport report = verificationReportRepository.findByReturnRequestId(returnId).orElse(new VerificationReport());
        report.setReturnRequest(rr);
        report.setVerifier(verifier);
        report.setVerificationStatus(VerificationReport.VerificationStatus.valueOf(verificationStatus));
        report.setNotes(notes);
        report.setFileData(fileData);
        report.setFileName(fileName);
        report.setSubmittedAt(LocalDateTime.now());
        verificationReportRepository.save(report);

        rr.setStatus(ReturnRequest.ReturnStatus.UNDER_REVIEW);
        returnRequestRepository.save(rr);

        Order order = rr.getOrder();
        order.setStatus(Order.OrderStatus.RETURN_UNDER_REVIEW);
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        return toDTO(rr);
    }

    @Transactional
    public ReturnRequestDTO acceptReturn(Long returnId) {
        ReturnRequest rr = returnRequestRepository.findById(returnId)
                .orElseThrow(() -> new RuntimeException("Return not found"));
        rr.setStatus(ReturnRequest.ReturnStatus.ACCEPTED);
        returnRequestRepository.save(rr);

        Order order = rr.getOrder();
        order.setStatus(Order.OrderStatus.REFUNDED);
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        walletService.refund(rr.getCustomer(), order.getTotalAmount(),
                "Refund for Order #" + order.getId());
        return toDTO(rr);
    }

    @Transactional
    public ReturnRequestDTO rejectReturn(Long returnId, String rejectionReason) {
        ReturnRequest rr = returnRequestRepository.findById(returnId)
                .orElseThrow(() -> new RuntimeException("Return not found"));
        rr.setStatus(ReturnRequest.ReturnStatus.REJECTED);
        rr.setRejectionReason(rejectionReason);
        returnRequestRepository.save(rr);

        Order order = rr.getOrder();
        order.setStatus(Order.OrderStatus.RETURN_REJECTED);
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        return toDTO(rr);
    }

    public ReturnRequestDTO toDTO(ReturnRequest rr) {
        ReturnRequestDTO dto = new ReturnRequestDTO();
        dto.setId(rr.getId());
        dto.setOrderId(rr.getOrder().getId());
        dto.setReason(rr.getReason());
        dto.setDescription(rr.getDescription());
        dto.setStatus(rr.getStatus().name());
        dto.setRejectionReason(rr.getRejectionReason());
        dto.setCreatedAt(rr.getCreatedAt());
        dto.setCustomerName(rr.getCustomer().getName());
        dto.setCustomerEmail(rr.getCustomer().getEmail());

        verificationReportRepository.findByReturnRequestId(rr.getId()).ifPresent(report -> {
            dto.setVerificationStatus(report.getVerificationStatus().name());
            dto.setVerifierNotes(report.getNotes());
            dto.setReportFileName(report.getFileName());
            dto.setReportFileData(report.getFileData());
        });
        return dto;
    }
}
