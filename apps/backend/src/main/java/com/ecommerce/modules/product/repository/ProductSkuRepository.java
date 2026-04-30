package com.ecommerce.modules.product.repository;

import com.ecommerce.modules.product.entity.ProductSku;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;
import java.util.Optional;
import java.util.List;

@Repository
public interface ProductSkuRepository extends JpaRepository<ProductSku, UUID> {
    Optional<ProductSku> findBySkuCode(String skuCode);
    List<ProductSku> findByProductId(UUID productId);
}
