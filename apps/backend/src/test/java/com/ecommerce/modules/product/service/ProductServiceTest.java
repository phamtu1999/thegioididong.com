package com.ecommerce.modules.product.service;

import com.ecommerce.modules.product.dto.request.CreateProductRequest;
import com.ecommerce.modules.product.dto.request.CreateProductSkuRequest;
import com.ecommerce.modules.product.dto.response.ProductResponse;
import com.ecommerce.modules.product.entity.Brand;
import com.ecommerce.modules.product.entity.Category;
import com.ecommerce.modules.product.entity.Product;
import com.ecommerce.modules.product.entity.ProductSku;
import com.ecommerce.modules.product.mapper.ProductMapper;
import com.ecommerce.modules.product.repository.BrandRepository;
import com.ecommerce.modules.product.repository.CategoryRepository;
import com.ecommerce.modules.product.repository.ProductRepository;
import com.ecommerce.modules.product.repository.ProductSkuRepository;
import com.ecommerce.modules.product.service.impl.ProductServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;
    @Mock
    private ProductSkuRepository productSkuRepository;
    @Mock
    private CategoryRepository categoryRepository;
    @Mock
    private BrandRepository brandRepository;
    @Mock
    private ProductMapper productMapper;

    @InjectMocks
    private ProductServiceImpl productService;

    private CreateProductRequest createRequest;
    private Category category;
    private Brand brand;
    private Product product;

    @BeforeEach
    void setUp() {
        category = Category.builder().id(UUID.randomUUID()).name("Electronics").build();
        brand = Brand.builder().id(UUID.randomUUID()).name("Apple").build();
        
        createRequest = new CreateProductRequest();
        createRequest.setName("iPhone 15");
        createRequest.setCategoryId(category.getId());
        createRequest.setBrandId(brand.getId());
        createRequest.setBasePrice(new BigDecimal("1000"));
        
        CreateProductSkuRequest skuReq = new CreateProductSkuRequest();
        skuReq.setSkuCode("IP15-BLK");
        skuReq.setStockTotal(10);
        createRequest.setSkus(List.of(skuReq));

        product = Product.builder()
                .id(UUID.randomUUID())
                .name("iPhone 15")
                .category(category)
                .brand(brand)
                .basePrice(new BigDecimal("1000"))
                .build();
    }

    @Test
    void createProduct_Success() {
        when(productMapper.toEntity(any())).thenReturn(product);
        when(categoryRepository.findById(any())).thenReturn(Optional.of(category));
        when(brandRepository.findById(any())).thenReturn(Optional.of(brand));
        when(productRepository.save(any())).thenReturn(product);
        when(productMapper.toSkuEntity(any())).thenReturn(new ProductSku());
        when(productRepository.findById(any())).thenReturn(Optional.of(product));
        when(productMapper.toResponse(any())).thenReturn(new ProductResponse());

        ProductResponse response = productService.createProduct(createRequest);

        assertNotNull(response);
        verify(productRepository, times(1)).save(any());
        verify(productSkuRepository, times(1)).save(any());
    }

    @Test
    void createProduct_CategoryNotFound_Failure() {
        when(productMapper.toEntity(any())).thenReturn(product);
        when(brandRepository.findById(any())).thenReturn(Optional.of(brand));
        when(categoryRepository.findById(any())).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> productService.createProduct(createRequest));
        verify(productRepository, never()).save(any());
    }
}
