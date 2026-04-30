package com.ecommerce.modules.admin.service;

import com.ecommerce.common.util.SecurityUtils;
import com.ecommerce.modules.admin.repository.AdminRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service("ss") // Security Service shorthand for SPEL
@RequiredArgsConstructor
public class AdminSecurityService {
    private final AdminRoleRepository adminRoleRepository;

    public boolean hasRole(String role) {
        UUID userId = SecurityUtils.getCurrentUserId();
        return adminRoleRepository.findByUserId(userId)
                .map(adminRole -> adminRole.getRole().equalsIgnoreCase(role))
                .orElse(false);
    }

    public boolean isSuperAdmin() {
        return hasRole("SUPER_ADMIN");
    }

    public boolean isStaff() {
        return hasRole("STAFF") || isSuperAdmin();
    }
}
