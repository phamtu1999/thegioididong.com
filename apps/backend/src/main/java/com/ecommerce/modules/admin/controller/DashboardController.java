package com.ecommerce.modules.admin.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.modules.admin.dto.DashboardStats;
import com.ecommerce.modules.order.repository.OrderRepository;
import com.ecommerce.modules.product.repository.ProductRepository;
import com.ecommerce.modules.user.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final ProfileRepository profileRepository;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStats>> getStats() {
        // In a real app, you might want a custom query for total revenue
        BigDecimal totalRevenue = orderRepository.findAll().stream()
                .map(order -> order.getTotalAmount())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        DashboardStats stats = DashboardStats.builder()
                .totalRevenue(totalRevenue)
                .totalOrders(orderRepository.count())
                .totalProducts(productRepository.count())
                .totalCustomers(profileRepository.count())
                .build();

        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
