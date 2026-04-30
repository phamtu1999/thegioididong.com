package com.ecommerce.modules.logistics.dto.response;

import lombok.Data;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
public class ShippingResponse {
    private UUID id;
    private UUID orderId;
    private String trackingNumber;
    private String carrier;
    private String status;
    private OffsetDateTime estimatedDelivery;
}
