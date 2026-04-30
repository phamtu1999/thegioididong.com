package com.ecommerce.modules.store.dto.response;

import lombok.Data;
import java.util.UUID;

@Data
public class StoreResponse {
    private UUID id;
    private String name;
    private String address;
    private String city;
    private Boolean isActive;
}
