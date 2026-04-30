package com.ecommerce.modules.order.service;

import com.ecommerce.modules.order.dto.request.CreateOrderRequest;
import com.ecommerce.modules.order.dto.request.OrderItemRequest;
import com.ecommerce.modules.order.dto.response.OrderResponse;
import com.ecommerce.modules.order.entity.Order;
import com.ecommerce.modules.order.repository.OrderRepository;
import com.ecommerce.modules.order.service.impl.OrderServiceImpl;
import com.ecommerce.modules.product.entity.Product;
import com.ecommerce.modules.product.entity.ProductSku;
import com.ecommerce.modules.product.repository.ProductSkuRepository;
import com.ecommerce.modules.user.entity.Profile;
import com.ecommerce.modules.user.repository.ProfileRepository;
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
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;
    @Mock
    private ProductSkuRepository skuRepository;
    @Mock
    private ProfileRepository profileRepository;

    @InjectMocks
    private OrderServiceImpl orderService;

    private UUID userId;
    private CreateOrderRequest request;
    private Profile profile;
    private ProductSku sku;

    @BeforeEach
    void setUp() {
        userId = UUID.randomUUID();
        profile = Profile.builder().id(userId).fullName("John Doe").build();
        
        sku = ProductSku.builder()
                .id(UUID.randomUUID())
                .skuCode("SKU-123")
                .stockTotal(10)
                .product(Product.builder().name("Test Product").basePrice(new BigDecimal("100")).build())
                .build();

        request = new CreateOrderRequest();
        request.setPaymentMethod("COD");
        request.setShippingAddress("123 Street");
        
        OrderItemRequest itemReq = new OrderItemRequest();
        itemReq.setSkuId(sku.getId());
        itemReq.setQuantity(2);
        request.setItems(List.of(itemReq));
    }

    @Test
    void createOrder_Success() {
        // Arrange
        when(profileRepository.findById(userId)).thenReturn(Optional.of(profile));
        when(skuRepository.findById(sku.getId())).thenReturn(Optional.of(sku));
        when(orderRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        OrderResponse response = orderService.createOrder(userId, request);

        // Assert
        assertNotNull(response);
        assertEquals("PENDING", response.getStatus());
        assertTrue(new BigDecimal("200.00").compareTo(response.getTotalAmount()) == 0);
        assertEquals(8, sku.getStockTotal()); // Stock deducted
        verify(orderRepository, times(1)).save(any());
    }

    @Test
    void createOrder_InsufficientStock_ThrowsException() {
        // Arrange
        sku.setStockTotal(1);
        when(profileRepository.findById(userId)).thenReturn(Optional.of(profile));
        when(skuRepository.findById(sku.getId())).thenReturn(Optional.of(sku));

        // Act & Assert
        RuntimeException ex = assertThrows(RuntimeException.class, () -> orderService.createOrder(userId, request));
        assertTrue(ex.getMessage().contains("Insufficient stock"));
    }
}
