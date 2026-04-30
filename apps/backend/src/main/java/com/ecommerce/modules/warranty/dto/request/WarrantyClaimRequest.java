package com.ecommerce.modules.warranty.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class WarrantyClaimRequest {
    @NotNull(message = "Warranty ID is required")
    private UUID warrantyId;

    @NotBlank(message = "Description is required")
    private String description;
}
