package com.ecommerce.modules.product.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
public class CreateProductRequest {
    @NotBlank(message = "Product name is required")
    private String name;

    private String slug;

    private String skuBase;

    private String description;

    @NotNull(message = "Base price is required")
    @PositiveOrZero(message = "Base price must be positive or zero")
    private BigDecimal basePrice;

    private String thumbnailUrl;

    private List<String> images;

    private Map<String, Object> specifications;

    private String status = "active";

    private Boolean isFeatured = false;

    @NotNull(message = "Category ID is required")
    private java.util.UUID categoryId;

    @NotNull(message = "Brand ID is required")
    private java.util.UUID brandId;

    private List<CreateProductSkuRequest> skus;
}
