package com.ecommerce.repository;

import com.ecommerce.model.VerificationReport;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface VerificationReportRepository extends JpaRepository<VerificationReport, Long> {
    Optional<VerificationReport> findByReturnRequestId(Long returnRequestId);
}
