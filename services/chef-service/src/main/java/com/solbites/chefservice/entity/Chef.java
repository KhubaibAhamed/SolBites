package com.solbites.chefservice.entity;

import jakarta.persistence.*;
import org.locationtech.jts.geom.Point;

import java.util.UUID;

@Entity
@Table(name = "chefs")
public class Chef {

    @Id
    @GeneratedValue
    private UUID id;

    private String name;

    @Column(columnDefinition = "geography(Point,4326)")
    private Point location; // PostGIS geography type: (longitude, latitude)

    @Enumerated(EnumType.STRING)
    private VerificationStatus verificationStatus;

    public Chef() {
    }

    // --- Getters / Setters ---

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Point getLocation() {
        return location;
    }

    public void setLocation(Point location) {
        this.location = location;
    }

    public VerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(VerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }
}
