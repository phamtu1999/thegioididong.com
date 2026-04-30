package com.ecommerce.modules.product.mapper;

import com.ecommerce.modules.product.dto.request.CreateProductRequest;
import com.ecommerce.modules.product.dto.request.CreateProductSkuRequest;
import com.ecommerce.modules.product.dto.response.ProductResponse;
import com.ecommerce.modules.product.entity.Product;
import com.ecommerce.modules.product.entity.ProductSku;
import com.ecommerce.modules.product.entity.Brand;
import com.ecommerce.modules.product.entity.Category;
import com.ecommerce.modules.product.dto.response.ProductSkuDto;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.stream.Collectors;

import java.util.UUID;

@Component
public class ProductMapper {

    public ProductResponse toResponse(Product product) {
        if (product == null) return null;

        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setSlug(product.getSlug());
        response.setSkuBase(product.getSkuBase());
        response.setDescription(product.getDescription());
        response.setBasePrice(product.getBasePrice());
        response.setThumbnailUrl(product.getThumbnailUrl());
        response.setImages(product.getImages());
        response.setSpecifications(product.getSpecifications());
        response.setStatus(product.getStatus());
        response.setIsFeatured(product.getIsFeatured());

        if (product.getBrand() != null) {
            response.setBrandId(product.getBrand().getId());
            response.setBrandName(product.getBrand().getName());
        }

        if (product.getCategory() != null) {
            response.setCategoryId(product.getCategory().getId());
            response.setCategoryName(product.getCategory().getName());
        }

        return response;
    }

    public ProductSkuDto toSkuDto(ProductSku sku) {
        if (sku == null) return null;
        ProductSkuDto dto = new ProductSkuDto();
        dto.setId(sku.getId());
        dto.setSkuCode(sku.getSkuCode());
        dto.setPriceOverride(sku.getPriceOverride());
        dto.setStockTotal(sku.getStockTotal());
        dto.setAttributeValues(sku.getAttributeValues());
        return dto;
    }

    public ProductSku toSkuEntity(CreateProductSkuRequest request) {
        if (request == null) return null;
        ProductSku sku = new ProductSku();
        sku.setSkuCode(request.getSkuCode());
        sku.setPriceOverride(request.getPriceOverride());
        sku.setStockTotal(request.getStockTotal());
        sku.setAttributeValues(request.getAttributeValues());
        return sku;
    }

    public Product toEntity(CreateProductRequest request) {
        if (request == null) return null;

        return Product.builder()
                .name(request.getName())
                .slug(request.getSlug())
                .skuBase(request.getSkuBase())
                .description(request.getDescription())
                .basePrice(request.getBasePrice())
                .thumbnailUrl(request.getThumbnailUrl())
                .images(request.getImages())
                .specifications(request.getSpecifications())
                .status(request.getStatus() != null ? request.getStatus() : "active")
                .isFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false)
                .build();
    }
}
