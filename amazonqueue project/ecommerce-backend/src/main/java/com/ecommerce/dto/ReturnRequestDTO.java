package com.ecommerce.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ReturnRequestDTO {
    private Long id;
    private Long orderId;
    private String reason;
    private String description;
    private String status;
    private String rejectionReason;
    private LocalDateTime createdAt;
    private String customerName;
    private String customerEmail;
    private String verificationStatus;
    private String verifierNotes;
    private String reportFileName;
    private String reportFileData;
}
