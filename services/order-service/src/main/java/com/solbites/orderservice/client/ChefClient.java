package com.solbites.orderservice.client;

import java.util.UUID;

/**
 * REST client to chef-service. Kept as an interface so it can be mocked in unit tests
 * and implemented with e.g. Spring's RestClient/WebClient in the real service.
 */
public interface ChefClient {

    boolean isChefActive(UUID chefId);

    double getDistanceToUser(UUID chefId, UUID userId);
}
