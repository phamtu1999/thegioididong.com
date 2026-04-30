package com.ecommerce.modules.promotion.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
public class PromotionResponse {
    private UUID id;
    private String name;
    private String discountType;
    private BigDecimal discountValue;
    private OffsetDateTime startDate;
    private OffsetDateTime endDate;
    private Boolean isActive;
}
