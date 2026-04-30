package com.ecommerce.modules.store.service.impl;

import com.ecommerce.modules.product.entity.ProductSku;
import com.ecommerce.modules.product.repository.ProductSkuRepository;
import com.ecommerce.modules.store.dto.response.StoreInventoryResponse;
import com.ecommerce.modules.store.dto.response.StoreResponse;
import com.ecommerce.modules.store.entity.Store;
import com.ecommerce.modules.store.entity.StoreInventory;
import com.ecommerce.modules.store.repository.StoreInventoryRepository;
import com.ecommerce.modules.store.repository.StoreRepository;
import com.ecommerce.modules.store.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StoreServiceImpl implements StoreService {
    private final StoreRepository storeRepository;
    private final StoreInventoryRepository inventoryRepository;
    private final ProductSkuRepository skuRepository;

    @Override
    public List<StoreResponse> getAllStores() {
        return storeRepository.findAll().stream()
                .map(this::mapToStoreResponse)
                .collect(Collectors.toList());
    }

    @Override
    public StoreResponse getStoreById(UUID id) {
        Store store = storeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Store not found"));
        return mapToStoreResponse(store);
    }

    @Override
    public List<StoreInventoryResponse> getInventoryByStore(UUID storeId) {
        return inventoryRepository.findByStoreId(storeId).stream()
                .map(this::mapToInventoryResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<StoreInventoryResponse> getInventoryBySku(UUID skuId) {
        return inventoryRepository.findBySkuId(skuId).stream()
                .map(this::mapToInventoryResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void updateStock(UUID storeId, UUID skuId, Integer quantityChange) {
        Store store = storeRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));
        ProductSku sku = skuRepository.findById(skuId)
                .orElseThrow(() -> new RuntimeException("SKU not found"));

        StoreInventory inventory = inventoryRepository.findByStoreIdAndSkuId(storeId, skuId)
                .orElseGet(() -> StoreInventory.builder()
                        .store(store)
                        .sku(sku)
                        .quantity(0)
                        .build());

        inventory.setQuantity(inventory.getQuantity() + quantityChange);
        if (inventory.getQuantity() < 0) {
            throw new RuntimeException("Stock cannot be negative");
        }

        inventoryRepository.save(inventory);

        // Update total stock in ProductSku if needed (denormalization for performance)
        // Note: In a production app, we'd usually calculate total stock from all stores or use a separate counter
        updateTotalSkuStock(skuId);
    }

    private void updateTotalSkuStock(UUID skuId) {
        List<StoreInventory> inventories = inventoryRepository.findBySkuId(skuId);
        int total = inventories.stream().mapToInt(StoreInventory::getQuantity).sum();
        
        ProductSku sku = skuRepository.findById(skuId).orElse(null);
        if (sku != null) {
            sku.setStockTotal(total);
            skuRepository.save(sku);
        }
    }

    private StoreResponse mapToStoreResponse(Store store) {
        StoreResponse response = new StoreResponse();
        response.setId(store.getId());
        response.setName(store.getName());
        response.setAddress(store.getAddress());
        response.setCity(store.getCity());
        response.setIsActive(store.getIsActive());
        return response;
    }

    private StoreInventoryResponse mapToInventoryResponse(StoreInventory inventory) {
        StoreInventoryResponse response = new StoreInventoryResponse();
        response.setId(inventory.getId());
        response.setStoreId(inventory.getStore().getId());
        response.setStoreName(inventory.getStore().getName());
        response.setSkuId(inventory.getSku().getId());
        response.setSkuCode(inventory.getSku().getSkuCode());
        response.setQuantity(inventory.getQuantity());
        return response;
    }
}
