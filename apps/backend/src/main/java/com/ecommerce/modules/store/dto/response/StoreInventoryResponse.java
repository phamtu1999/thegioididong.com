package com.ecommerce.modules.store.dto.response;

import lombok.Data;
import java.util.UUID;

@Data
public class StoreInventoryResponse {
    private UUID id;
    private UUID storeId;
    private String storeName;
    private UUID skuId;
    private String skuCode;
    private Integer quantity;
}
