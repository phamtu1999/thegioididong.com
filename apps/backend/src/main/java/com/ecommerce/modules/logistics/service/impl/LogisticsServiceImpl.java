package com.ecommerce.modules.logistics.service.impl;

import com.ecommerce.modules.logistics.dto.response.ShippingResponse;
import com.ecommerce.modules.logistics.entity.Shipping;
import com.ecommerce.modules.logistics.repository.ShippingRepository;
import com.ecommerce.modules.logistics.service.LogisticsService;
import com.ecommerce.modules.order.entity.Order;
import com.ecommerce.modules.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LogisticsServiceImpl implements LogisticsService {
    private final ShippingRepository shippingRepository;
    private final OrderRepository orderRepository;

    @Override
    @Transactional
    public ShippingResponse createShipping(UUID orderId, String carrier) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Shipping shipping = Shipping.builder()
                .order(order)
                .carrier(carrier)
                .status("PENDING")
                .estimatedDelivery(OffsetDateTime.now().plusDays(3))
                .build();

        Shipping saved = shippingRepository.save(shipping);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public void updateShippingStatus(UUID shippingId, String status, String trackingNumber) {
        Shipping shipping = shippingRepository.findById(shippingId)
                .orElseThrow(() -> new RuntimeException("Shipping record not found"));
        
        shipping.setStatus(status);
        if (trackingNumber != null) {
            shipping.setTrackingNumber(trackingNumber);
        }
        shippingRepository.save(shipping);
    }

    @Override
    public ShippingResponse getShippingByOrder(UUID orderId) {
        return shippingRepository.findByOrderId(orderId)
                .map(this::mapToResponse)
                .orElse(null);
    }

    private ShippingResponse mapToResponse(Shipping s) {
        ShippingResponse r = new ShippingResponse();
        r.setId(s.getId());
        r.setOrderId(s.getOrder().getId());
        r.setTrackingNumber(s.getTrackingNumber());
        r.setCarrier(s.getCarrier());
        r.setStatus(s.getStatus());
        r.setEstimatedDelivery(s.getEstimatedDelivery());
        return r;
    }
}
