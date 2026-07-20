package com.solbites.orderservice.exception;

import java.util.UUID;

public class ChefUnavailableException extends RuntimeException {

    public ChefUnavailableException(UUID chefId) {
        super("Chef is not currently active: " + chefId);
    }
}
