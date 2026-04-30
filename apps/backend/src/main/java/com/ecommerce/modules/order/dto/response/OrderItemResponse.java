package com.ecommerce.modules.order.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class OrderItemResponse {
    private UUID id;
    private UUID skuId;
    private String skuCode;
    private String productName;
    private Integer quantity;
    private BigDecimal priceAtPurchase;
}
