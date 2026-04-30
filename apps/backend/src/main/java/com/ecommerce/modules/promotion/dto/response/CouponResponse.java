package com.ecommerce.modules.promotion.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
public class CouponResponse {
    private UUID id;
    private String code;
    private BigDecimal discountValue;
    private Integer usageLimit;
    private Integer usageCount;
    private OffsetDateTime endDate;
}
