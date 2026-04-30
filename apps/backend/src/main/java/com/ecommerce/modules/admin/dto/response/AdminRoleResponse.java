package com.ecommerce.modules.admin.dto.response;

import lombok.Data;
import java.util.Map;
import java.util.UUID;

@Data
public class AdminRoleResponse {
    private UUID id;
    private UUID userId;
    private String role;
    private Map<String, Object> permissions;
}
