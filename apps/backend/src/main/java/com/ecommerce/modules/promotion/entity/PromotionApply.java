package com.ecommerce.modules.promotion.entity;

import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;
import java.util.UUID;

@Entity
@Table(name = "promotion_applies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@IdClass(PromotionApplyId.class)
public class PromotionApply {
    @Id
    @Column(name = "promotion_id")
    private UUID promotionId;

    @Id
    @Column(name = "applied_to_id")
    private UUID appliedToId;

    @Column(name = "applied_to_type", length = 20)
    private String appliedToType; // PRODUCT, CATEGORY

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "promotion_id", insertable = false, updatable = false)
    private Promotion promotion;
}

@Data
@NoArgsConstructor
@AllArgsConstructor
class PromotionApplyId implements Serializable {
    private UUID promotionId;
    private UUID appliedToId;
}
