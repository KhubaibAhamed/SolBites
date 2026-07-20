package com.solbites.chefservice.repository;

import com.solbites.chefservice.entity.Chef;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface ChefRepository extends JpaRepository<Chef, UUID> {

    @Query(value = """
        SELECT * FROM chefs c
        WHERE ST_DWithin(c.location, ST_MakePoint(:lng, :lat)::geography, :radiusMeters)
        AND c.verification_status = 'VERIFIED'
        ORDER BY ST_Distance(c.location, ST_MakePoint(:lng, :lat)::geography)
        """, nativeQuery = true)
    List<Chef> findNearby(@Param("lat") double lat,
                           @Param("lng") double lng,
                           @Param("radiusMeters") double radiusMeters);
}
