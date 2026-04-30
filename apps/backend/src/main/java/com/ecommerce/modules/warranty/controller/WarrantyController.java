package com.ecommerce.modules.warranty.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.common.util.SecurityUtils;
import com.ecommerce.modules.warranty.dto.request.WarrantyClaimRequest;
import com.ecommerce.modules.warranty.dto.response.WarrantyResponse;
import com.ecommerce.modules.warranty.service.WarrantyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/warranty")
@RequiredArgsConstructor
public class WarrantyController {
    private final WarrantyService warrantyService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<WarrantyResponse>>> getMyWarranties() {
        UUID userId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(warrantyService.getMyWarranties(userId)));
    }

    @PostMapping("/claims")
    public ResponseEntity<ApiResponse<String>> createClaim(@Valid @RequestBody WarrantyClaimRequest request) {
        warrantyService.createClaim(request);
        return ResponseEntity.ok(ApiResponse.success("Warranty claim created successfully"));
    }
}
