package com.ecommerce.modules.warranty.repository;

import com.ecommerce.modules.warranty.entity.ProductSerial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductSerialRepository extends JpaRepository<ProductSerial, UUID> {
    Optional<ProductSerial> findBySerialNumber(String serialNumber);
    List<ProductSerial> findByOrderId(UUID orderId);
}
