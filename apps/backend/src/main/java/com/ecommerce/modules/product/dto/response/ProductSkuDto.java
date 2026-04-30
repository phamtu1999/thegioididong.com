package com.ecommerce.modules.product.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;
import java.util.Map;

@Data
public class ProductSkuDto {
    private UUID id;
    private String skuCode;
    private BigDecimal priceOverride;
    private Integer stockTotal;
    private Map<String, Object> attributeValues;
}
