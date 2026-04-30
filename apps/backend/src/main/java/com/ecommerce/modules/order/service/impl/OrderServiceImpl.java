package com.ecommerce.modules.order.service.impl;

import com.ecommerce.modules.order.dto.request.CreateOrderRequest;
import com.ecommerce.modules.order.dto.request.OrderItemRequest;
import com.ecommerce.modules.order.dto.response.OrderItemResponse;
import com.ecommerce.modules.order.dto.response.OrderResponse;
import com.ecommerce.modules.order.entity.Order;
import com.ecommerce.modules.order.entity.OrderItem;
import com.ecommerce.modules.order.repository.OrderRepository;
import com.ecommerce.modules.order.service.OrderService;
import com.ecommerce.modules.product.entity.ProductSku;
import com.ecommerce.modules.product.repository.ProductSkuRepository;
import com.ecommerce.modules.user.entity.Profile;
import com.ecommerce.modules.user.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    private final ProductSkuRepository skuRepository;
    private final ProfileRepository profileRepository;

    @Override
    @Transactional
    public OrderResponse createOrder(UUID userId, CreateOrderRequest request) {
        Profile user = profileRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User profile not found"));

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.getItems()) {
            ProductSku sku = skuRepository.findById(itemReq.getSkuId())
                    .orElseThrow(() -> new RuntimeException("SKU not found: " + itemReq.getSkuId()));

            if (sku.getStockTotal() < itemReq.getQuantity()) {
                throw new RuntimeException("Insufficient stock for SKU: " + sku.getSkuCode());
            }

            // Determine price: override > product base price
            BigDecimal price = sku.getPriceOverride() != null ? 
                    sku.getPriceOverride() : sku.getProduct().getBasePrice();

            OrderItem orderItem = OrderItem.builder()
                    .sku(sku)
                    .quantity(itemReq.getQuantity())
                    .priceAtPurchase(price)
                    .build();
            
            orderItems.add(orderItem);
            totalAmount = totalAmount.add(price.multiply(BigDecimal.valueOf(itemReq.getQuantity())));

            // Deduct stock
            sku.setStockTotal(sku.getStockTotal() - itemReq.getQuantity());
            skuRepository.save(sku);
        }

        Order order = Order.builder()
                .user(user)
                .orderNumber(generateOrderNumber())
                .totalAmount(totalAmount)
                .status("PENDING")
                .paymentMethod(request.getPaymentMethod())
                .shippingAddress(request.getShippingAddress())
                .items(orderItems)
                .build();

        // Link items to order
        for (OrderItem item : orderItems) {
            item.setOrder(order);
        }

        Order savedOrder = orderRepository.save(order);
        return mapToResponse(savedOrder);
    }

    @Override
    public OrderResponse getOrderById(UUID id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        return mapToResponse(order);
    }

    @Override
    public List<OrderResponse> getMyOrders(UUID userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void updateOrderStatus(UUID id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        orderRepository.save(order);
    }

    private String generateOrderNumber() {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyMMddHHmmss"));
        int random = new Random().nextInt(900) + 100;
        return "ORD-" + timestamp + random;
    }

    private OrderResponse mapToResponse(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setOrderNumber(order.getOrderNumber());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());
        response.setPaymentMethod(order.getPaymentMethod());
        response.setShippingAddress(order.getShippingAddress());
        response.setCreatedAt(order.getCreatedAt());
        
        if (order.getItems() != null) {
            response.setItems(order.getItems().stream().map(item -> {
                OrderItemResponse itemResp = new OrderItemResponse();
                itemResp.setId(item.getId());
                itemResp.setSkuId(item.getSku().getId());
                itemResp.setSkuCode(item.getSku().getSkuCode());
                itemResp.setProductName(item.getSku().getProduct().getName());
                itemResp.setQuantity(item.getQuantity());
                itemResp.setPriceAtPurchase(item.getPriceAtPurchase());
                return itemResp;
            }).collect(Collectors.toList()));
        }
        
        return response;
    }
}
