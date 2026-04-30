package com.ecommerce.modules.store.service;

import com.ecommerce.modules.store.dto.response.StoreResponse;
import com.ecommerce.modules.store.dto.response.StoreInventoryResponse;

import java.util.List;
import java.util.UUID;

public interface StoreService {
    List<StoreResponse> getAllStores();
    StoreResponse getStoreById(UUID id);
    List<StoreInventoryResponse> getInventoryByStore(UUID storeId);
    List<StoreInventoryResponse> getInventoryBySku(UUID skuId);
    void updateStock(UUID storeId, UUID skuId, Integer quantityChange);
}
