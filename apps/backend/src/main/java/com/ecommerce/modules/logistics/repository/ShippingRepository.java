package com.ecommerce.modules.logistics.repository;

import com.ecommerce.modules.logistics.entity.Shipping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ShippingRepository extends JpaRepository<Shipping, UUID> {
    Optional<Shipping> findByOrderId(UUID orderId);
    Optional<Shipping> findByTrackingNumber(String trackingNumber);
}
