package com.ecommerce.modules.promotion.service.impl;

import com.ecommerce.modules.promotion.dto.response.CouponResponse;
import com.ecommerce.modules.promotion.dto.response.PromotionResponse;
import com.ecommerce.modules.promotion.entity.Coupon;
import com.ecommerce.modules.promotion.entity.Promotion;
import com.ecommerce.modules.promotion.entity.PromotionApply;
import com.ecommerce.modules.promotion.repository.CouponRepository;
import com.ecommerce.modules.promotion.repository.PromotionApplyRepository;
import com.ecommerce.modules.promotion.repository.PromotionRepository;
import com.ecommerce.modules.promotion.service.PromotionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PromotionServiceImpl implements PromotionService {
    private final PromotionRepository promotionRepository;
    private final PromotionApplyRepository applyRepository;
    private final CouponRepository couponRepository;

    @Override
    public List<PromotionResponse> getActivePromotions() {
        return promotionRepository.findActivePromotions(OffsetDateTime.now()).stream()
                .map(this::mapToPromotionResponse)
                .collect(Collectors.toList());
    }

    @Override
    public BigDecimal calculateDiscountedPrice(UUID productId, UUID categoryId, BigDecimal originalPrice) {
        List<Promotion> activePromotions = promotionRepository.findActivePromotions(OffsetDateTime.now());
        BigDecimal bestPrice = originalPrice;

        for (Promotion promotion : activePromotions) {
            boolean applies = isPromotionApplicable(promotion.getId(), productId, categoryId);
            if (applies) {
                BigDecimal discounted = applyDiscount(promotion, originalPrice);
                if (discounted.compareTo(bestPrice) < 0) {
                    bestPrice = discounted;
                }
            }
        }
        return bestPrice;
    }

    @Override
    public CouponResponse validateCoupon(String code) {
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));

        if (coupon.getEndDate() != null && coupon.getEndDate().isBefore(OffsetDateTime.now())) {
            throw new RuntimeException("Coupon expired");
        }

        if (coupon.getUsageLimit() != null && coupon.getUsageCount() >= coupon.getUsageLimit()) {
            throw new RuntimeException("Coupon usage limit reached");
        }

        return mapToCouponResponse(coupon);
    }

    @Override
    @Transactional
    public void useCoupon(String code) {
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));
        coupon.setUsageCount(coupon.getUsageCount() + 1);
        couponRepository.save(coupon);
    }

    private boolean isPromotionApplicable(UUID promotionId, UUID productId, UUID categoryId) {
        List<PromotionApply> applies = applyRepository.findByPromotionId(promotionId);
        for (PromotionApply apply : applies) {
            if ("PRODUCT".equals(apply.getAppliedToType()) && apply.getAppliedToId().equals(productId)) {
                return true;
            }
            if ("CATEGORY".equals(apply.getAppliedToType()) && apply.getAppliedToId().equals(categoryId)) {
                return true;
            }
        }
        return false;
    }

    private BigDecimal applyDiscount(Promotion promotion, BigDecimal originalPrice) {
        if ("PERCENT".equals(promotion.getDiscountType())) {
            BigDecimal discount = originalPrice.multiply(promotion.getDiscountValue())
                    .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
            return originalPrice.subtract(discount);
        } else if ("FIXED".equals(promotion.getDiscountType())) {
            return originalPrice.subtract(promotion.getDiscountValue()).max(BigDecimal.ZERO);
        }
        return originalPrice;
    }

    private PromotionResponse mapToPromotionResponse(Promotion p) {
        PromotionResponse r = new PromotionResponse();
        r.setId(p.getId());
        r.setName(p.getName());
        r.setDiscountType(p.getDiscountType());
        r.setDiscountValue(p.getDiscountValue());
        r.setStartDate(p.getStartDate());
        r.setEndDate(p.getEndDate());
        r.setIsActive(p.getIsActive());
        return r;
    }

    private CouponResponse mapToCouponResponse(Coupon c) {
        CouponResponse r = new CouponResponse();
        r.setId(c.getId());
        r.setCode(c.getCode());
        r.setDiscountValue(c.getDiscountValue());
        r.setUsageLimit(c.getUsageLimit());
        r.setUsageCount(c.getUsageCount());
        r.setEndDate(c.getEndDate());
        return r;
    }
}
