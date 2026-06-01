"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { gpx } from "@tmcw/togeojson";
import * as L from "leaflet";
import Link from "next/link";
import { client } from "@/sanity/lib/client";

// Fix for default Leaflet marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface RouteData {
  title: string;
  slug: string;
  geoData: any;
  color: string;
}

// A palette of premium outdoor colors for the routes
const COLORS = ["#D94444", "#F2A900", "#4B8BBE", "#30694B", "#8C5E58", "#5A8BAA"];

// Component to adjust bounds to fit ALL routes
function MapBounds({ routes }: { routes: RouteData[] }) {
  const map = useMap();
  useEffect(() => {
    if (routes.length > 0) {
      const bounds = L.latLngBounds([]);
      let hasBounds = false;
      
      routes.forEach((route) => {
        if (route.geoData) {
          const geoJsonLayer = L.geoJSON(route.geoData);
          const layerBounds = geoJsonLayer.getBounds();
          if (layerBounds.isValid()) {
            bounds.extend(layerBounds);
            hasBounds = true;
          }
        }
      });
      
      if (hasBounds) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [routes, map]);
  return null;
}

export default function CatalogMap() {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadRoutes() {
      try {
        // Fetch all treks that have a GPX file uploaded
        const treks = await client.fetch(`
          *[_type == "trekDetails" && defined(gpxFile)] {
            title,
            "slug": slug.current,
            "gpxUrl": gpxFile.asset->url
          }
        `);

        if (!treks || treks.length === 0) {
          setLoading(false);
          return;
        }

        const loadedRoutes: RouteData[] = [];
        
        // Fetch and parse GPX files concurrently
        await Promise.all(
          treks.map(async (trek: any, index: number) => {
            try {
              const res = await fetch(trek.gpxUrl);
              if (!res.ok) throw new Error("Fetch failed");
              const gpxText = await res.text();
              const parser = new DOMParser();
              const xmlDoc = parser.parseFromString(gpxText, "text/xml");
              const converted = gpx(xmlDoc);
              
              loadedRoutes.push({
                title: trek.title,
                slug: trek.slug,
                geoData: converted,
                color: COLORS[index % COLORS.length]
              });
            } catch (err) {
              console.error(`Failed to load GPX for ${trek.title}`, err);
            }
          })
        );

        setRoutes(loadedRoutes);
      } catch (err) {
        console.error("Error loading Catalog Map data:", err);
        setError("Failed to load map data.");
      } finally {
        setLoading(false);
      }
    }
    
    loadRoutes();
  }, []);

  // Default Kashmir center
  const defaultCenter: L.LatLngTuple = [34.0837, 74.7973]; 

  if (loading) {
    return (
      <div style={{ height: "500px", width: "100%", borderRadius: "16px", backgroundColor: "#1e1e1e", display: "flex", justifyContent: "center", alignItems: "center", color: "white" }}>
        Loading Grand Map...
      </div>
    );
  }

  // If no routes are found, we can just hide the map or show an empty map.
  // We'll show an empty map centered on Kashmir so it still looks cool.
  
  return (
    <div style={{ height: "500px", width: "100%", borderRadius: "16px", overflow: "hidden", position: "relative", border: "4px solid #F5F0E8", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
      {error && (
        <div style={{ position: "absolute", top: 10, left: '50%', transform: 'translateX(-50%)', backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1000, color: "white", padding: '8px 16px', borderRadius: '8px' }}>
          {error}
        </div>
      )}
      
      <MapContainer 
        center={defaultCenter} 
        zoom={8} 
        style={{ height: "100%", width: "100%", zIndex: 1 }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
          url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          maxZoom={17}
        />
        
        {routes.map((route, idx) => (
          <GeoJSON 
            key={idx}
            data={route.geoData} 
            style={{
              color: route.color,
              weight: 5,
              opacity: 0.9,
            }}
          >
            <Popup>
              <div style={{ textAlign: "center" }}>
                <h3 style={{ margin: "0 0 8px 0", fontSize: "16px", color: "#333", fontFamily: "var(--font-outfit)" }}>{route.title}</h3>
                <Link 
                  href={`/treks/${route.slug}`} 
                  style={{ 
                    display: "inline-block", 
                    backgroundColor: "var(--accent-gold)", 
                    color: "var(--text-primary)", 
                    padding: "6px 12px", 
                    borderRadius: "4px", 
                    textDecoration: "none",
                    fontWeight: "bold",
                    fontSize: "12px"
                  }}
                >
                  View Details
                </Link>
              </div>
            </Popup>
          </GeoJSON>
        ))}
        
        <MapBounds routes={routes} />
      </MapContainer>
    </div>
  );
}
