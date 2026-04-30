package com.ecommerce.modules.admin.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.modules.admin.dto.response.AdminRoleResponse;
import com.ecommerce.modules.admin.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin/roles")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService adminService;

    @PostMapping("/assign/{userId}")
    @PreAuthorize("@ss.isSuperAdmin()")
    public ResponseEntity<ApiResponse<AdminRoleResponse>> assignRole(
            @PathVariable UUID userId,
            @RequestParam String role,
            @RequestBody(required = false) Map<String, Object> permissions) {
        return ResponseEntity.ok(ApiResponse.success(adminService.assignRole(userId, role, permissions)));
    }

    @GetMapping
    @PreAuthorize("@ss.isSuperAdmin()")
    public ResponseEntity<ApiResponse<List<AdminRoleResponse>>> getAllRoles() {
        return ResponseEntity.ok(ApiResponse.success(adminService.getAllAdminRoles()));
    }

    @DeleteMapping("/{userId}")
    @PreAuthorize("@ss.isSuperAdmin()")
    public ResponseEntity<ApiResponse<String>> removeRole(@PathVariable UUID userId) {
        adminService.removeAdminRole(userId);
        return ResponseEntity.ok(ApiResponse.success("Admin role removed successfully"));
    }
}
