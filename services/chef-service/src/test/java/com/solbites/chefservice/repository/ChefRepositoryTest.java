package com.solbites.chefservice.repository;

import com.solbites.chefservice.entity.Chef;
import com.solbites.chefservice.entity.VerificationStatus;
import org.junit.jupiter.api.Test;
import org.locationtech.jts.geom.Coordinate;
import org.locationtech.jts.geom.GeometryFactory;
import org.locationtech.jts.geom.Point;
import org.locationtech.jts.geom.PrecisionModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/*
 * NOTE (TDD): This test is written BEFORE the Chef entity/repository query logic is finalized.
 * It should FAIL initially (no PostGIS query wired up / entity not mapped), then PASS once
 * ChefRepository.findNearby() and the Chef entity mapping (see entity/Chef.java) are in place.
 */
@DataJpaTest
@Testcontainers
class ChefRepositoryTest {

    @Container
    static PostgreSQLContainer<?> postgres =
            new PostgreSQLContainer<>("postgis/postgis:16-3.4");

    @Autowired
    private ChefRepository chefRepository;

    private static final GeometryFactory GEOMETRY_FACTORY = new GeometryFactory(new PrecisionModel(), 4326);

    @Test
    void findNearbyChefs_returnsOnlyChefsWithinRadius() {
        // Given: two chefs, one ~2km away, one ~30km away from the search point (Hyderabad)
        chefRepository.save(buildChef("Near Chef", 78.4738, 17.4239, VerificationStatus.VERIFIED));
        chefRepository.save(buildChef("Far Chef", 78.5691, 17.6868, VerificationStatus.VERIFIED));

        // When: searching within 5km of Hyderabad center
        List<Chef> results = chefRepository.findNearby(17.4239, 78.4738, 5000);

        // Then
        assertThat(results).extracting(Chef::getName).containsExactly("Near Chef");
        assertThat(results).extracting(Chef::getName).doesNotContain("Far Chef");
    }

    @Test
    void findNearbyChefs_excludesUnverifiedChefs() {
        chefRepository.save(buildChef("Unverified Chef", 78.4738, 17.4239, VerificationStatus.PENDING));

        List<Chef> results = chefRepository.findNearby(17.4239, 78.4738, 5000);

        assertThat(results).isEmpty();
    }

    private Chef buildChef(String name, double lng, double lat, VerificationStatus status) {
        Chef chef = new Chef();
        chef.setName(name);
        Point point = GEOMETRY_FACTORY.createPoint(new Coordinate(lng, lat));
        chef.setLocation(point);
        chef.setVerificationStatus(status);
        return chef;
    }
}
