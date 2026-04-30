package com.ecommerce.modules.user.dto.response;

import lombok.Data;
import java.util.UUID;

@Data
public class ProfileResponse {
    private UUID id;
    private String email;
    private String fullName;
    private String phoneNumber;
    private String avatarUrl;
    private String memberTierName;
    private java.math.BigDecimal totalSpent;
}
