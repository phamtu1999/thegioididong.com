package com.ecommerce.modules.product.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

import java.math.BigDecimal;
import java.util.Map;

@Data
public class CreateProductSkuRequest {
    @NotBlank(message = "SKU code is required")
    private String skuCode;

    @PositiveOrZero(message = "Price override must be positive or zero")
    private BigDecimal priceOverride;

    @NotNull(message = "Stock total is required")
    @PositiveOrZero(message = "Stock total must be positive or zero")
    private Integer stockTotal;

    private Map<String, Object> attributeValues;
}
