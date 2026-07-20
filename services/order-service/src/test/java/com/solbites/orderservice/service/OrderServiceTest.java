package com.solbites.orderservice.service;

import com.solbites.orderservice.client.ChefClient;
import com.solbites.orderservice.dto.CreateOrderRequest;
import com.solbites.orderservice.entity.FulfillmentType;
import com.solbites.orderservice.entity.Order;
import com.solbites.orderservice.entity.OrderStatus;
import com.solbites.orderservice.exception.ChefUnavailableException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/*
 * NOTE (TDD): Written before OrderService's real logic is finalized. Should FAIL first
 * (class/methods not implemented), then PASS once service/OrderService.java is in place.
 */
class OrderServiceTest {

    private final OrderRepository orderRepository = mock(OrderRepository.class);
    private final ChefClient chefClient = mock(ChefClient.class);
    private OrderService orderService;

    private final UUID chefId = UUID.randomUUID();
    private final UUID userId = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        orderService = new OrderService(orderRepository, chefClient);
        when(orderRepository.save(any(Order.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    void createOrder_selfPickup_hasZeroDeliveryFee() {
        when(chefClient.isChefActive(any())).thenReturn(true);

        CreateOrderRequest request = new CreateOrderRequest(
                chefId, userId, Collections.emptyList(), FulfillmentType.SELF_PICKUP);

        Order order = orderService.createOrder(request);

        assertThat(order.getDeliveryFee()).isEqualByComparingTo(BigDecimal.ZERO);
        assertThat(order.getStatus()).isEqualTo(OrderStatus.PLACED);
    }

    @Test
    void createOrder_delivery_calculatesFeeBasedOnDistance() {
        when(chefClient.isChefActive(any())).thenReturn(true);
        when(chefClient.getDistanceToUser(any(), any())).thenReturn(6.5);

        CreateOrderRequest request = new CreateOrderRequest(
                chefId, userId, Collections.emptyList(), FulfillmentType.DELIVERY);

        Order order = orderService.createOrder(request);

        assertThat(order.getDeliveryFee()).isGreaterThan(BigDecimal.ZERO);
    }

    @Test
    void createOrder_inactiveChef_throwsException() {
        when(chefClient.isChefActive(any())).thenReturn(false);

        CreateOrderRequest request = new CreateOrderRequest(
                chefId, userId, Collections.emptyList(), FulfillmentType.SELF_PICKUP);

        assertThrows(ChefUnavailableException.class, () -> orderService.createOrder(request));
    }
}
