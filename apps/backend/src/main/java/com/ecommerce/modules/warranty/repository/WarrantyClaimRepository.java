package com.ecommerce.modules.warranty.repository;

import com.ecommerce.modules.warranty.entity.WarrantyClaim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface WarrantyClaimRepository extends JpaRepository<WarrantyClaim, UUID> {
    List<WarrantyClaim> findByWarrantyId(UUID warrantyId);
}
