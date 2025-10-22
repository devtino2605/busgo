"use client";

import { useEffect, useRef, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

interface RouteMapProps {
  from: string;
  to: string;
  pickupPoints?: Array<{
    name: string;
    time: string;
    address: string;
    coordinates?: [number, number];
  }>;
  dropoffPoints?: Array<{
    name: string;
    time: string;
    address: string;
    coordinates?: [number, number];
  }>;
  restStops?: Array<{
    name: string;
    time: string;
    duration: string;
    coordinates?: [number, number];
  }>;
}

// Mock coordinates for major cities in Vietnam
const cityCoordinates: Record<string, [number, number]> = {
  "Hà Nội": [21.0285, 105.8542],
  "TP. Hồ Chí Minh": [10.8231, 106.6297],
  "Đà Nẵng": [16.0544, 108.2022],
  "Hải Phòng": [20.8449, 106.6881],
  "Cần Thơ": [10.0452, 105.7469],
  "Nha Trang": [12.2388, 109.1967],
  Huế: [16.4637, 107.5909],
  "Đà Lạt": [11.9404, 108.4583],
  "Vũng Tàu": [10.346, 107.0843],
  "Quy Nhơn": [13.783, 109.2196],
};

const RouteMap: React.FC<RouteMapProps> = ({
  from,
  to,
  pickupPoints = [],
  dropoffPoints = [],
  restStops = [],
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const isMapInitialized = useRef(false);

  // Memoize route key to detect actual route changes
  const routeKey = useMemo(() => {
    return `${from}-${to}`;
  }, [from, to]);

  useEffect(() => {
    // Only initialize map once per route
    if (!mapContainerRef.current || isMapInitialized.current) return;

    // Fix for default marker icons (only in browser)
    if (typeof window !== "undefined") {
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "/leaflet/marker-icon-2x.png",
        iconUrl: "/leaflet/marker-icon.png",
        shadowUrl: "/leaflet/marker-shadow.png",
      });
    }

    isMapInitialized.current = true;

    // Get coordinates
    const fromCoords = cityCoordinates[from] || [21.0285, 105.8542];
    const toCoords = cityCoordinates[to] || [16.0544, 108.2022];

    // Initialize map
    const map = L.map(mapContainerRef.current).setView(fromCoords, 7);
    mapRef.current = map;

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom icons
    const createCustomIcon = (color: string, emoji: string) => {
      return L.divIcon({
        className: "custom-div-icon",
        html: `<div style="background-color: ${color}; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); font-size: 18px;">${emoji}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });
    };

    const pickupIcon = createCustomIcon("#22c55e", "🚌");
    const dropoffIcon = createCustomIcon("#ef4444", "🏁");
    const restStopIcon = createCustomIcon("#f97316", "☕");

    // Add markers for pickup points
    pickupPoints.forEach((point, index) => {
      const coords = point.coordinates || fromCoords;
      L.marker(coords, { icon: pickupIcon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: sans-serif;">
            <div style="font-weight: bold; color: #22c55e; margin-bottom: 4px;">🟢 Điểm đón ${
              index + 1
            }</div>
            <div style="font-weight: 600; margin-bottom: 2px;">${
              point.name
            }</div>
            <div style="font-size: 12px; color: #666; margin-bottom: 2px;">${
              point.address
            }</div>
            <div style="font-size: 12px; color: #2563eb; font-weight: 600;">🕐 ${
              point.time
            }</div>
          </div>`
        );
    });

    // Add markers for dropoff points
    dropoffPoints.forEach((point, index) => {
      const coords = point.coordinates || toCoords;
      L.marker(coords, { icon: dropoffIcon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: sans-serif;">
            <div style="font-weight: bold; color: #ef4444; margin-bottom: 4px;">🔴 Điểm trả ${
              index + 1
            }</div>
            <div style="font-weight: 600; margin-bottom: 2px;">${
              point.name
            }</div>
            <div style="font-size: 12px; color: #666; margin-bottom: 2px;">${
              point.address
            }</div>
            <div style="font-size: 12px; color: #2563eb; font-weight: 600;">🕐 ${
              point.time
            }</div>
          </div>`
        );
    });

    // Add markers for rest stops
    restStops.forEach((stop, index) => {
      if (stop.coordinates) {
        L.marker(stop.coordinates, { icon: restStopIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family: sans-serif;">
              <div style="font-weight: bold; color: #f97316; margin-bottom: 4px;">🟠 Điểm dừng ${
                index + 1
              }</div>
              <div style="font-weight: 600; margin-bottom: 2px;">${
                stop.name
              }</div>
              <div style="font-size: 12px; color: #666; margin-bottom: 2px;">Dừng: ${
                stop.duration
              }</div>
              <div style="font-size: 12px; color: #2563eb; font-weight: 600;">🕐 ${
                stop.time
              }</div>
            </div>`
          );
      }
    });

    // Build waypoints for routing
    const waypoints: L.LatLng[] = [];

    // Add pickup point (first one or from city)
    if (pickupPoints.length > 0 && pickupPoints[0].coordinates) {
      waypoints.push(
        L.latLng(pickupPoints[0].coordinates[0], pickupPoints[0].coordinates[1])
      );
    } else {
      waypoints.push(L.latLng(fromCoords[0], fromCoords[1]));
    }

    // Add rest stops as waypoints
    restStops.forEach((stop) => {
      if (stop.coordinates) {
        waypoints.push(L.latLng(stop.coordinates[0], stop.coordinates[1]));
      }
    });

    // Add dropoff point (last one or to city)
    if (
      dropoffPoints.length > 0 &&
      dropoffPoints[dropoffPoints.length - 1].coordinates
    ) {
      const lastDropoff = dropoffPoints[dropoffPoints.length - 1];
      waypoints.push(
        L.latLng(lastDropoff.coordinates![0], lastDropoff.coordinates![1])
      );
    } else {
      waypoints.push(L.latLng(toCoords[0], toCoords[1]));
    }

    // Use Leaflet Routing Machine to draw real road route
    const routingControl = (L as any).Routing.control({
      waypoints: waypoints,
      routeWhileDragging: false,
      show: false, // Hide the instructions panel
      addWaypoints: false, // Don't allow adding waypoints by clicking
      lineOptions: {
        styles: [{ color: "#3b82f6", weight: 5, opacity: 0.8 }],
        extendToWaypoints: true,
        missingRouteTolerance: 0,
      },
      router: (L as any).Routing.osrmv1({
        serviceUrl: "https://router.project-osrm.org/route/v1",
        profile: "driving", // Use driving profile for bus routes
      }),
      createMarker: function () {
        return null; // Don't create default markers, we have custom ones
      },
    }).addTo(map);

    // Fit bounds to show all waypoints
    const bounds = L.latLngBounds(waypoints);
    map.fitBounds(bounds, { padding: [50, 50] });

    // Cleanup
    return () => {
      if (mapRef.current) {
        if (routingControl) {
          mapRef.current.removeControl(routingControl);
        }
        mapRef.current.remove();
        mapRef.current = null;
      }
      isMapInitialized.current = false;
    };
  }, [routeKey]); // Only re-init if route actually changes

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-lg overflow-hidden border border-border">
      <style>{`
        .leaflet-routing-container {
          display: none !important;
        }
        .leaflet-control-container .leaflet-routing-container-hide {
          display: none !important;
        }
      `}</style>
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-border z-[1000]">
        <div className="text-xs font-semibold mb-2">Chú thích:</div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            <span>Điểm đón</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
            <span>Điểm trả</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
            <span>Điểm dừng</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-1.5 bg-blue-500 rounded"
              style={{ borderTop: "2px dashed #3b82f6" }}
            ></div>
            <span>Lộ trình xe</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteMap;
