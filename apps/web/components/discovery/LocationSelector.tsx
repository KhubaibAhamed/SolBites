"use client";

import { useState, useEffect } from "react";

interface Props {
  onLocationChange: (lat: number | null, lng: number | null) => void;
}

export default function LocationSelector({ onLocationChange }: Props) {
  const [label, setLabel] = useState("Detecting location…");

  useEffect(() => {
    // Auto-detect via device GPS on mount; falls back to manual entry if denied.
    navigator.geolocation?.getCurrentPosition(
      (position) => {
        setLabel("Current location");
        onLocationChange(position.coords.latitude, position.coords.longitude);
      },
      () => {
        setLabel("Set your location");
        onLocationChange(null, null);
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button onClick={() => {/* TODO: manual location editor / address search */}}>
      📍 {label}
    </button>
  );
}
