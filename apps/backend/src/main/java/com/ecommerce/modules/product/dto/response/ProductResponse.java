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

    public BrandInfo getBrand() {
        if (brandId == null) return null;
        return new BrandInfo(brandId, brandName);
    }

    public CategoryInfo getCategory() {
        if (categoryId == null) return null;
        return new CategoryInfo(categoryId, categoryName);
    }

    public record BrandInfo(UUID id, String name) {}
    public record CategoryInfo(UUID id, String name) {}
}
