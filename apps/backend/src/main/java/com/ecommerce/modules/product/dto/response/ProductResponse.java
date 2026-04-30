package com.ecommerce.modules.product.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;
import java.util.List;
import java.util.Map;

@Data
public class ProductResponse {
    private UUID id;
    private String name;
    private String slug;
    private String skuBase;
    private String description;
    private BigDecimal basePrice;
    private String thumbnailUrl;
    private List<String> images;
    private Map<String, Object> specifications;
    private List<ProductSkuDto> skus;
    private String status;
    private Boolean isFeatured;
    private UUID brandId;
    private String brandName;
    private UUID categoryId;
    private String categoryName;
}
