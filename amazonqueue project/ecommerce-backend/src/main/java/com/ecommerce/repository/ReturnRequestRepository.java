package com.ecommerce.repository;

import com.ecommerce.model.ReturnRequest;
import com.ecommerce.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ReturnRequestRepository extends JpaRepository<ReturnRequest, Long> {
    List<ReturnRequest> findByCustomer(User customer);
    List<ReturnRequest> findByStatus(ReturnRequest.ReturnStatus status);
    Optional<ReturnRequest> findByOrderId(Long orderId);
}
