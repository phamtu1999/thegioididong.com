package com.ecommerce.modules.warranty.service;

import com.ecommerce.modules.warranty.dto.request.WarrantyClaimRequest;
import com.ecommerce.modules.warranty.dto.response.WarrantyResponse;

import java.util.List;
import java.util.UUID;

public interface WarrantyService {
    void registerSoldProduct(UUID orderId, List<String> serialNumbers);
    List<WarrantyResponse> getMyWarranties(UUID userId);
    void createClaim(WarrantyClaimRequest request);
}
