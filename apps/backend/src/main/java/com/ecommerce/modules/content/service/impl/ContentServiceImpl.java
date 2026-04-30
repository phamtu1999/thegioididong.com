package com.ecommerce.modules.content.service.impl;

import com.ecommerce.modules.content.dto.request.ReviewRequest;
import com.ecommerce.modules.content.dto.response.ReviewResponse;
import com.ecommerce.modules.content.dto.response.SeoMetadataResponse;
import com.ecommerce.modules.content.entity.Review;
import com.ecommerce.modules.content.entity.SeoMetadata;
import com.ecommerce.modules.content.repository.ReviewRepository;
import com.ecommerce.modules.content.repository.SeoMetadataRepository;
import com.ecommerce.modules.content.service.ContentService;
import com.ecommerce.modules.product.entity.Product;
import com.ecommerce.modules.product.repository.ProductRepository;
import com.ecommerce.modules.user.entity.Profile;
import com.ecommerce.modules.user.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContentServiceImpl implements ContentService {
    private final ReviewRepository reviewRepository;
    private final SeoMetadataRepository seoRepository;
    private final ProductRepository productRepository;
    private final ProfileRepository profileRepository;

    @Override
    @Transactional
    public ReviewResponse createReview(UUID userId, ReviewRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        Profile user = profileRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User profile not found"));

        Review review = Review.builder()
                .product(product)
                .user(user)
                .rating(request.getRating())
                .comment(request.getComment())
                .build();

        Review savedReview = reviewRepository.save(review);
        return mapToReviewResponse(savedReview);
    }

    @Override
    public List<ReviewResponse> getProductReviews(UUID productId) {
        return reviewRepository.findByProductId(productId).stream()
                .map(this::mapToReviewResponse)
                .collect(Collectors.toList());
    }

    @Override
    public SeoMetadataResponse getSeoMetadata(String entityType, UUID entityId) {
        return seoRepository.findByEntityTypeAndEntityId(entityType, entityId)
                .map(seo -> {
                    SeoMetadataResponse res = new SeoMetadataResponse();
                    res.setMetaTitle(seo.getMetaTitle());
                    res.setMetaDescription(seo.getMetaDescription());
                    return res;
                })
                .orElse(null);
    }

    private ReviewResponse mapToReviewResponse(Review review) {
        ReviewResponse response = new ReviewResponse();
        response.setId(review.getId());
        response.setProductId(review.getProduct().getId());
        response.setProductName(review.getProduct().getName());
        response.setUserName(review.getUser().getFullName());
        response.setUserAvatar(review.getUser().getAvatarUrl());
        response.setRating(review.getRating());
        response.setComment(review.getComment());
        response.setCreatedAt(review.getCreatedAt());
        return response;
    }
}
