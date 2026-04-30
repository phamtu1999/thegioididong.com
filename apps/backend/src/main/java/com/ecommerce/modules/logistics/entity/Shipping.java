package com.ecommerce.modules.logistics.entity;

import com.ecommerce.modules.order.entity.Order;
import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "shipping")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Shipping {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    private Order order;

    @Column(name = "tracking_number", length = 100)
    private String trackingNumber;

    @Column(length = 100)
    private String carrier;

    @Column(length = 30)
    private String status; // PENDING, SHIPPED, DELIVERED, RETURNED

    @Column(name = "estimated_delivery")
    private OffsetDateTime estimatedDelivery;
}
