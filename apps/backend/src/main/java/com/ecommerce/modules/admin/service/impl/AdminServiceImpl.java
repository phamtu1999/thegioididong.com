package com.ecommerce.modules.admin.service.impl;

import com.ecommerce.modules.admin.dto.response.AdminRoleResponse;
import com.ecommerce.modules.admin.entity.AdminRole;
import com.ecommerce.modules.admin.repository.AdminRoleRepository;
import com.ecommerce.modules.admin.service.AdminService;
import com.ecommerce.modules.user.entity.Profile;
import com.ecommerce.modules.user.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {
    private final AdminRoleRepository adminRoleRepository;
    private final ProfileRepository profileRepository;

    @Override
    @Transactional
    public AdminRoleResponse assignRole(UUID userId, String role, Map<String, Object> permissions) {
        Profile user = profileRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User profile not found"));

        AdminRole adminRole = adminRoleRepository.findByUserId(userId)
                .orElse(AdminRole.builder().user(user).build());

        adminRole.setRole(role.toUpperCase());
        adminRole.setPermissions(permissions);

        AdminRole saved = adminRoleRepository.save(adminRole);
        return mapToResponse(saved);
    }

    @Override
    public AdminRoleResponse getUserRole(UUID userId) {
        return adminRoleRepository.findByUserId(userId)
                .map(this::mapToResponse)
                .orElseThrow(() -> new RuntimeException("Admin role not found for user"));
    }

    @Override
    public List<AdminRoleResponse> getAllAdminRoles() {
        return adminRoleRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void removeAdminRole(UUID userId) {
        AdminRole adminRole = adminRoleRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Admin role not found"));
        adminRoleRepository.delete(adminRole);
    }

    private AdminRoleResponse mapToResponse(AdminRole role) {
        AdminRoleResponse res = new AdminRoleResponse();
        res.setId(role.getId());
        res.setUserId(role.getUser().getId());
        res.setRole(role.getRole());
        res.setPermissions(role.getPermissions());
        return res;
    }
}
