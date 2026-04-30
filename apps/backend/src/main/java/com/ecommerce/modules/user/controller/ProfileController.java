package com.ecommerce.modules.user.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.common.util.SecurityUtils;
import com.ecommerce.modules.user.dto.response.ProfileResponse;
import com.ecommerce.modules.user.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class ProfileController {
    private final ProfileService profileService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<ProfileResponse>> getMyProfile() {
        UUID userId = SecurityUtils.getCurrentUserId();
        String email = SecurityUtils.getCurrentUserEmail();
        
        // Auto-sync if not exists
        profileService.syncProfile(userId, email);
        
        ProfileResponse profile = profileService.getProfile(userId);
        profile.setEmail(email); // Set email from JWT
        
        return ResponseEntity.ok(ApiResponse.success(profile));
    }
}
