package com.ecommerce.modules.promotion.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.modules.promotion.dto.response.CouponResponse;
import com.ecommerce.modules.promotion.dto.response.PromotionResponse;
import com.ecommerce.modules.promotion.service.PromotionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/promotions")
@RequiredArgsConstructor
public class PromotionController {
    private final PromotionService promotionService;

    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<PromotionResponse>>> getActivePromotions() {
        return ResponseEntity.ok(ApiResponse.success(promotionService.getActivePromotions()));
    }

    @GetMapping("/coupons/validate")
    public ResponseEntity<ApiResponse<CouponResponse>> validateCoupon(@RequestParam String code) {
        return ResponseEntity.ok(ApiResponse.success(promotionService.validateCoupon(code)));
    }
}
