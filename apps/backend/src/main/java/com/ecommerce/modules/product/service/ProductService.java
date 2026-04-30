package com.ecommerce.modules.product.service;

import com.ecommerce.modules.product.dto.request.CreateProductRequest;
import com.ecommerce.modules.product.dto.response.ProductResponse;
import java.util.List;
import java.util.UUID;

public interface ProductService {
    List<ProductResponse> getAllProducts(UUID categoryId, UUID brandId);
    ProductResponse getProductById(UUID id);
    ProductResponse createProduct(CreateProductRequest request);
    void deleteProduct(UUID id);
}
