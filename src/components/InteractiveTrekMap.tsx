"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { gpx } from "@tmcw/togeojson";
import * as L from "leaflet";

// Fix for default Leaflet marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Component to automatically adjust the map bounds to fit the GeoJSON data
function MapBounds({ geoJsonData }: { geoJsonData: any }) {
  const map = useMap();
  useEffect(() => {
    if (geoJsonData) {
      const geoJsonLayer = L.geoJSON(geoJsonData);
      const bounds = geoJsonLayer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [geoJsonData, map]);
  return null;
}

export default function InteractiveTrekMap({ gpxUrl, title }: { gpxUrl?: string; title: string }) {
  const [geoData, setGeoData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!!gpxUrl);

  useEffect(() => {
    if (!gpxUrl) return;
    
    async function fetchGpx() {
      try {
        const res = await fetch(gpxUrl);
        if (!res.ok) throw new Error("Failed to fetch GPX file");
        const gpxText = await res.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(gpxText, "text/xml");
        const converted = gpx(xmlDoc);
        setGeoData(converted);
      } catch (err) {
        console.error("Error loading GPX:", err);
        setError("Failed to load map route.");
      } finally {
        setLoading(false);
      }
    }
    
    fetchGpx();
  }, [gpxUrl]);

  // Default to a central coordinate in Kashmir if no GPX is provided or while loading
  const defaultCenter: L.LatLngTuple = [34.0837, 74.7973]; 

  return (
    <div style={{ height: "100%", width: "100%", minHeight: "400px", borderRadius: "12px", overflow: "hidden", position: "relative" }}>
      {loading && (
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000, color: "white" }}>
          Loading Map Route...
        </div>
      )}
      {error && (
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000, color: "white" }}>
          {error}
        </div>
      )}
      
      <MapContainer 
        center={defaultCenter} 
        zoom={9} 
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
          url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          maxZoom={17}
        />
        
        {geoData && (
          <>
            <GeoJSON 
              data={geoData} 
              style={{
                color: "#D94444",
                weight: 4,
                opacity: 0.8,
              }}
            />
            <MapBounds geoJsonData={geoData} />
          </>
        )}
      </MapContainer>
    </div>
  );
}
