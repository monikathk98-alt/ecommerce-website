package com.ecommerce.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_reports")
@Data
@NoArgsConstructor
public class VerificationReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "return_request_id")
    private ReturnRequest returnRequest;

    @ManyToOne
    @JoinColumn(name = "verifier_id")
    private User verifier;

    @Enumerated(EnumType.STRING)
    private VerificationStatus verificationStatus;

    @Column(length = 2000)
    private String notes;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String fileData;

    private String fileName;
    private LocalDateTime submittedAt = LocalDateTime.now();

    public enum VerificationStatus {
        VERIFIED_GENUINE, VERIFIED_FRAUD, INCONCLUSIVE
    }
}
