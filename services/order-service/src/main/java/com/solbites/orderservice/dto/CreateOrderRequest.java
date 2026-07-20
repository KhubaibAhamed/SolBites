package com.solbites.orderservice.dto;

import com.solbites.orderservice.entity.FulfillmentType;

import java.util.List;
import java.util.UUID;

public record CreateOrderRequest(
        UUID chefId,
        UUID userId,
        List<OrderItemRequest> items,
        FulfillmentType fulfillmentType
) {
}
