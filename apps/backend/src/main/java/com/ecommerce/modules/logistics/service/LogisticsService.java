package com.ecommerce.modules.logistics.service;

import com.ecommerce.modules.logistics.dto.response.ShippingResponse;

import java.util.UUID;

public interface LogisticsService {
    ShippingResponse createShipping(UUID orderId, String carrier);
    void updateShippingStatus(UUID shippingId, String status, String trackingNumber);
    ShippingResponse getShippingByOrder(UUID orderId);
}
