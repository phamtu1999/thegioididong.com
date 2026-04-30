package com.ecommerce.modules.admin.service;

import com.ecommerce.modules.admin.dto.response.AdminRoleResponse;

import java.util.List;
import java.util.Map;
import java.util.UUID;

public interface AdminService {
    AdminRoleResponse assignRole(UUID userId, String role, Map<String, Object> permissions);
    AdminRoleResponse getUserRole(UUID userId);
    List<AdminRoleResponse> getAllAdminRoles();
    void removeAdminRole(UUID userId);
}
