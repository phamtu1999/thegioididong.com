package com.ecommerce.modules.promotion.repository;

import com.ecommerce.modules.promotion.entity.PromotionApply;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PromotionApplyRepository extends JpaRepository<PromotionApply, UUID> {
    List<PromotionApply> findByAppliedToIdAndAppliedToType(UUID entityId, String entityType);
    List<PromotionApply> findByPromotionId(UUID promotionId);
}
