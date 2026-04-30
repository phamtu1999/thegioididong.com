package com.ecommerce.modules.warranty.dto.response;

import lombok.Data;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
public class WarrantyResponse {
    private UUID id;
    private String serialNumber;
    private String productName;
    private OffsetDateTime startDate;
    private OffsetDateTime endDate;
    private String status;
}
