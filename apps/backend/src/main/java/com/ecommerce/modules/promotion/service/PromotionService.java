package com.ecommerce.modules.promotion.service;

import com.ecommerce.modules.promotion.dto.response.PromotionResponse;
import com.ecommerce.modules.promotion.dto.response.CouponResponse;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public interface PromotionService {
    List<PromotionResponse> getActivePromotions();
    BigDecimal calculateDiscountedPrice(UUID productId, UUID categoryId, BigDecimal originalPrice);
    CouponResponse validateCoupon(String code);
    void useCoupon(String code);
}
