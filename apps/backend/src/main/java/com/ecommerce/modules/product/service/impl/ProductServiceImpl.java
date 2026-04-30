package com.ecommerce.modules.product.service.impl;

import com.ecommerce.modules.product.dto.request.CreateProductRequest;
import com.ecommerce.modules.product.dto.response.ProductResponse;
import com.ecommerce.modules.product.entity.Product;
import com.ecommerce.modules.product.entity.Brand;
import com.ecommerce.modules.product.entity.Category;
import com.ecommerce.modules.product.mapper.ProductMapper;
import com.ecommerce.modules.product.repository.ProductRepository;
import com.ecommerce.modules.product.repository.BrandRepository;
import com.ecommerce.modules.product.repository.CategoryRepository;
import com.ecommerce.modules.product.repository.ProductSkuRepository;
import com.ecommerce.modules.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;
    private final BrandRepository brandRepository;
    private final CategoryRepository categoryRepository;
    private final ProductSkuRepository productSkuRepository;
    private final ProductMapper productMapper;

    @Override
    public List<ProductResponse> getAllProducts(UUID categoryId, UUID brandId) {
        return productRepository.findAll().stream()
                .filter(p -> categoryId == null || (p.getCategory() != null && p.getCategory().getId().equals(categoryId)))
                .filter(p -> brandId == null || (p.getBrand() != null && p.getBrand().getId().equals(brandId)))
                .map(productMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProductResponse getProductById(UUID id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        ProductResponse response = productMapper.toResponse(product);
        
        response.setSkus(productSkuRepository.findByProductId(product.getId()).stream()
                .map(productMapper::toSkuDto)
                .collect(Collectors.toList()));
                
        return response;
    }

    @Override
    @Transactional
    public ProductResponse createProduct(CreateProductRequest request) {
        Product product = productMapper.toEntity(request);
        
        if (request.getBrandId() != null) {
            Brand brand = brandRepository.findById(request.getBrandId())
                    .orElseThrow(() -> new RuntimeException("Brand not found"));
            product.setBrand(brand);
        }
        
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setCategory(category);
        }

        Product savedProduct = productRepository.save(product);
        
        if (request.getSkus() != null && !request.getSkus().isEmpty()) {
            request.getSkus().forEach(skuReq -> {
                com.ecommerce.modules.product.entity.ProductSku sku = productMapper.toSkuEntity(skuReq);
                sku.setProduct(savedProduct);
                productSkuRepository.save(sku);
            });
        }

        return getProductById(savedProduct.getId());
    }

    @Override
    @Transactional
    public void deleteProduct(UUID id) {
        productRepository.deleteById(id);
    }
}
