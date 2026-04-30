package com.ecommerce.modules.order.service;

import com.ecommerce.modules.order.dto.request.CreateOrderRequest;
import com.ecommerce.modules.order.dto.response.OrderResponse;

import java.util.List;
import java.util.UUID;

public interface OrderService {
    OrderResponse createOrder(UUID userId, CreateOrderRequest request);
    OrderResponse getOrderById(UUID id);
    List<OrderResponse> getMyOrders(UUID userId);
    void updateOrderStatus(UUID id, String status);
}
