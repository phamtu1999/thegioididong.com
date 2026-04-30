package com.ecommerce.modules.warranty.service.impl;

import com.ecommerce.modules.warranty.dto.request.WarrantyClaimRequest;
import com.ecommerce.modules.warranty.dto.response.WarrantyResponse;
import com.ecommerce.modules.warranty.entity.ProductSerial;
import com.ecommerce.modules.warranty.entity.Warranty;
import com.ecommerce.modules.warranty.entity.WarrantyClaim;
import com.ecommerce.modules.warranty.repository.ProductSerialRepository;
import com.ecommerce.modules.warranty.repository.WarrantyClaimRepository;
import com.ecommerce.modules.warranty.repository.WarrantyRepository;
import com.ecommerce.modules.warranty.service.WarrantyService;
import com.ecommerce.modules.order.entity.Order;
import com.ecommerce.modules.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WarrantyServiceImpl implements WarrantyService {
    private final ProductSerialRepository serialRepository;
    private final WarrantyRepository warrantyRepository;
    private final WarrantyClaimRepository claimRepository;
    private final OrderRepository orderRepository;

    @Override
    @Transactional
    public void registerSoldProduct(UUID orderId, List<String> serialNumbers) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        for (String sn : serialNumbers) {
            ProductSerial serial = serialRepository.findBySerialNumber(sn)
                    .orElseThrow(() -> new RuntimeException("Serial number not found in inventory: " + sn));
            
            if (!"AVAILABLE".equals(serial.getStatus())) {
                throw new RuntimeException("Serial number " + sn + " is already " + serial.getStatus());
            }

            serial.setStatus("SOLD");
            serial.setOrder(order);
            serialRepository.save(serial);

            // Create CareS Warranty
            Warranty warranty = Warranty.builder()
                    .serial(serial)
                    .startDate(OffsetDateTime.now())
                    .endDate(OffsetDateTime.now().plusYears(1))
                    .status("ACTIVE")
                    .build();
            warrantyRepository.save(warranty);
        }
    }

    @Override
    public List<WarrantyResponse> getMyWarranties(UUID userId) {
        // Find all orders for user, then all serials for those orders
        List<Order> userOrders = orderRepository.findByUserId(userId);
        
        return userOrders.stream()
                .flatMap(order -> serialRepository.findByOrderId(order.getId()).stream())
                .map(serial -> warrantyRepository.findBySerialId(serial.getId()).orElse(null))
                .filter(w -> w != null)
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void createClaim(WarrantyClaimRequest request) {
        Warranty warranty = warrantyRepository.findById(request.getWarrantyId())
                .orElseThrow(() -> new RuntimeException("Warranty not found"));

        if (!"ACTIVE".equals(warranty.getStatus())) {
            throw new RuntimeException("Warranty is not active (Status: " + warranty.getStatus() + ")");
        }

        WarrantyClaim claim = WarrantyClaim.builder()
                .warranty(warranty)
                .description(request.getDescription())
                .status("PENDING")
                .build();
        claimRepository.save(claim);
    }

    private WarrantyResponse mapToResponse(Warranty w) {
        WarrantyResponse r = new WarrantyResponse();
        r.setId(w.getId());
        r.setSerialNumber(w.getSerial().getSerialNumber());
        r.setProductName(w.getSerial().getSku().getProduct().getName());
        r.setStartDate(w.getStartDate());
        r.setEndDate(w.getEndDate());
        r.setStatus(w.getStatus());
        return r;
    }
}
