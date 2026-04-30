package com.ecommerce.modules.product.service;

import com.ecommerce.modules.product.entity.Brand;
import com.ecommerce.modules.product.repository.BrandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BrandService {
    private final BrandRepository brandRepository;

    public List<Brand> getAllBrands() {
        return brandRepository.findAll();
    }

    public Brand getBrandById(java.util.UUID id) {
        return brandRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
    }

    public Brand createBrand(Brand brand) {
        return brandRepository.save(brand);
    }

    public Brand updateBrand(java.util.UUID id, Brand brandDetails) {
        Brand brand = getBrandById(id);
        brand.setName(brandDetails.getName());
        brand.setSlug(brandDetails.getSlug());
        brand.setDescription(brandDetails.getDescription());
        brand.setLogoUrl(brandDetails.getLogoUrl());
        brand.setStatus(brandDetails.getStatus());
        brand.setIsFeatured(brandDetails.getIsFeatured());
        return brandRepository.save(brand);
    }

    public void deleteBrand(java.util.UUID id) {
        brandRepository.deleteById(id);
    }
}
