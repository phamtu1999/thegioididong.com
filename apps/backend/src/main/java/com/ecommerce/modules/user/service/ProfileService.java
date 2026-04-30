package com.ecommerce.modules.user.service;

import com.ecommerce.modules.user.dto.response.ProfileResponse;
import java.util.UUID;

public interface ProfileService {
    ProfileResponse getProfile(UUID userId);
    ProfileResponse updateProfile(UUID userId, Object updateRequest); // To be detailed
    void syncProfile(UUID userId, String email);
}
