package com.ecommerce.modules.content.dto.response;

import lombok.Data;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
public class ReviewResponse {
    private UUID id;
    private UUID productId;
    private String productName;
    private String userName;
    private String userAvatar;
    private Integer rating;
    private String comment;
    private OffsetDateTime createdAt;
}
