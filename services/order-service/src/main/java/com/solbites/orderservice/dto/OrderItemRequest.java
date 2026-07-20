package com.solbites.orderservice.dto;

import java.util.UUID;

public record OrderItemRequest(
        UUID menuItemId,
        int quantity
) {
}
