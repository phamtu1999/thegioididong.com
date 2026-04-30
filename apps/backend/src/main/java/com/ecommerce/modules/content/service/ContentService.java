package com.ecommerce.modules.content.service;

import com.ecommerce.modules.content.dto.request.ReviewRequest;
import com.ecommerce.modules.content.dto.response.ReviewResponse;
import com.ecommerce.modules.content.dto.response.SeoMetadataResponse;

import java.util.List;
import java.util.UUID;

public interface ContentService {
    // Reviews
    ReviewResponse createReview(UUID userId, ReviewRequest request);
    List<ReviewResponse> getProductReviews(UUID productId);
    
    // SEO
    SeoMetadataResponse getSeoMetadata(String entityType, UUID entityId);
}
