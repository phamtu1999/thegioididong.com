package com.ecommerce.modules.user.service.impl;

import com.ecommerce.modules.user.dto.response.ProfileResponse;
import com.ecommerce.modules.user.entity.Profile;
import com.ecommerce.modules.user.repository.ProfileRepository;
import com.ecommerce.modules.user.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {
    private final ProfileRepository profileRepository;

    @Override
    public ProfileResponse getProfile(UUID userId) {
        Profile profile = profileRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        
        ProfileResponse response = new ProfileResponse();
        response.setId(profile.getId());
        response.setEmail(profile.getEmail());
        response.setFullName(profile.getFullName());
        response.setPhoneNumber(profile.getPhoneNumber());
        response.setAvatarUrl(profile.getAvatarUrl());
        response.setTotalSpent(profile.getTotalSpent());
        
        if (profile.getTier() != null) {
            response.setMemberTierName(profile.getTier().getTierName());
        }
        
        return response;
    }

    @Override
    @Transactional
    public void syncProfile(UUID userId, String email) {
        if (!profileRepository.existsById(userId)) {
            Profile profile = new Profile();
            profile.setId(userId);
            profile.setEmail(email);
            profile.setTotalSpent(java.math.BigDecimal.ZERO);
            profile.setRole("CUSTOMER");
            profileRepository.save(profile);
        }
    }

    @Override
    public ProfileResponse updateProfile(UUID userId, Object updateRequest) {
        // Implementation for update
        return getProfile(userId);
    }
}
