package com.ecommerce.modules.content.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.common.util.SecurityUtils;
import com.ecommerce.modules.content.dto.request.ReviewRequest;
import com.ecommerce.modules.content.dto.response.ReviewResponse;
import com.ecommerce.modules.content.service.ContentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/content")
@RequiredArgsConstructor
public class ReviewController {
    private final ContentService contentService;

    @PostMapping("/reviews")
    public ResponseEntity<ApiResponse<ReviewResponse>> createReview(@Valid @RequestBody ReviewRequest request) {
        UUID userId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(contentService.createReview(userId, request)));
    }

    @GetMapping("/reviews/product/{productId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getProductReviews(@PathVariable UUID productId) {
        return ResponseEntity.ok(ApiResponse.success(contentService.getProductReviews(productId)));
    }
}
