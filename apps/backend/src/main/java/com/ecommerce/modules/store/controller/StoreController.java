package com.ecommerce.modules.store.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.modules.store.dto.response.StoreInventoryResponse;
import com.ecommerce.modules.store.dto.response.StoreResponse;
import com.ecommerce.modules.store.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/stores")
@RequiredArgsConstructor
public class StoreController {
    private final StoreService storeService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<StoreResponse>>> getAllStores() {
        return ResponseEntity.ok(ApiResponse.success(storeService.getAllStores()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<StoreResponse>> getStoreById(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(storeService.getStoreById(id)));
    }

    @GetMapping("/{id}/inventory")
    public ResponseEntity<ApiResponse<List<StoreInventoryResponse>>> getStoreInventory(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(storeService.getInventoryByStore(id)));
    }

    @GetMapping("/inventory/sku/{skuId}")
    public ResponseEntity<ApiResponse<List<StoreInventoryResponse>>> getSkuInventory(@PathVariable UUID skuId) {
        return ResponseEntity.ok(ApiResponse.success(storeService.getInventoryBySku(skuId)));
    }

    // This would ideally be secured with @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/inventory/{skuId}/update")
    public ResponseEntity<ApiResponse<Void>> updateStock(
            @PathVariable UUID id,
            @PathVariable UUID skuId,
            @RequestParam Integer change) {
        storeService.updateStock(id, skuId, change);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
