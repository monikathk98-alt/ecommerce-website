package com.ecommerce.controller;

import com.ecommerce.dto.ReturnRequestDTO;
import com.ecommerce.service.ReturnService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Base64;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/returns")
@RequiredArgsConstructor
public class ReturnController {

    private final ReturnService returnService;

    @PostMapping("/request")
    public ResponseEntity<ReturnRequestDTO> requestReturn(@AuthenticationPrincipal UserDetails user,
                                                           @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(returnService.requestReturn(
                user.getUsername(),
                Long.valueOf(body.get("orderId")),
                body.get("reason"),
                body.get("description")));
    }

    @GetMapping("/my")
    public ResponseEntity<List<ReturnRequestDTO>> getMyReturns(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(returnService.getMyReturns(user.getUsername()));
    }

    @GetMapping
    public ResponseEntity<List<ReturnRequestDTO>> getAllReturns() {
        return ResponseEntity.ok(returnService.getAllReturns());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReturnRequestDTO> getReturn(@PathVariable Long id) {
        return ResponseEntity.ok(returnService.getById(id));
    }

    @PostMapping("/{id}/report")
    public ResponseEntity<ReturnRequestDTO> submitReport(@PathVariable Long id,
                                                          @AuthenticationPrincipal UserDetails user,
                                                          @RequestParam("verificationStatus") String verificationStatus,
                                                          @RequestParam("notes") String notes,
                                                          @RequestParam(value = "file", required = false) MultipartFile file) throws Exception {
        String fileData = null;
        String fileName = null;
        if (file != null && !file.isEmpty()) {
            fileData = Base64.getEncoder().encodeToString(file.getBytes());
            fileName = file.getOriginalFilename();
        }
        return ResponseEntity.ok(returnService.submitReport(id, user.getUsername(), verificationStatus, notes, fileData, fileName));
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<ReturnRequestDTO> acceptReturn(@PathVariable Long id) {
        return ResponseEntity.ok(returnService.acceptReturn(id));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<ReturnRequestDTO> rejectReturn(@PathVariable Long id,
                                                          @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(returnService.rejectReturn(id, body.get("rejectionReason")));
    }
}
