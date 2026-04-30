package com.ecommerce.modules.store.entity;

import com.ecommerce.modules.product.entity.ProductSku;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "store_inventory", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"store_id", "sku_id"})
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StoreInventory {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "store_id")
    private Store store;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sku_id")
    private ProductSku sku;

    @Column(nullable = false)
    @Builder.Default
    private Integer quantity = 0;
}
