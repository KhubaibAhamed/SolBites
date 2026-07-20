package com.solbites.orderservice.service;

import com.solbites.orderservice.client.ChefClient;
import com.solbites.orderservice.dto.CreateOrderRequest;
import com.solbites.orderservice.entity.FulfillmentType;
import com.solbites.orderservice.entity.Order;
import com.solbites.orderservice.entity.OrderStatus;
import com.solbites.orderservice.exception.ChefUnavailableException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class OrderService {

    private static final BigDecimal BASE_DELIVERY_FEE = new BigDecimal("20.00");
    private static final BigDecimal PER_KM_FEE = new BigDecimal("8.00");

    private final OrderRepository orderRepository;
    private final ChefClient chefClient;

    public OrderService(OrderRepository orderRepository, ChefClient chefClient) {
        this.orderRepository = orderRepository;
        this.chefClient = chefClient;
    }

    public Order createOrder(CreateOrderRequest request) {
        if (!chefClient.isChefActive(request.chefId())) {
            throw new ChefUnavailableException(request.chefId());
        }

        BigDecimal deliveryFee = BigDecimal.ZERO;
        if (request.fulfillmentType() == FulfillmentType.DELIVERY) {
            double distanceKm = chefClient.getDistanceToUser(request.chefId(), request.userId());
            deliveryFee = calculateDeliveryFee(distanceKm);
        }

        Order order = new Order();
        order.setChefId(request.chefId());
        order.setUserId(request.userId());
        order.setFulfillmentType(request.fulfillmentType());
        order.setStatus(OrderStatus.PLACED);
        order.setDeliveryFee(deliveryFee);
        // subtotal calculation is a separate PricingService concern (menu item lookups, quantity math)

        return orderRepository.save(order);
    }

    private BigDecimal calculateDeliveryFee(double distanceKm) {
        return BASE_DELIVERY_FEE.add(PER_KM_FEE.multiply(BigDecimal.valueOf(distanceKm)));
    }
}
