package com.ecommerce.modules.store.repository;

import com.ecommerce.modules.store.entity.StoreInventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface StoreInventoryRepository extends JpaRepository<StoreInventory, UUID> {
    List<StoreInventory> findByStoreId(UUID storeId);
    List<StoreInventory> findBySkuId(UUID skuId);
    Optional<StoreInventory> findByStoreIdAndSkuId(UUID storeId, UUID skuId);
}
