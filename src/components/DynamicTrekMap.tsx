"use client";

import dynamic from "next/dynamic";

// Leaflet relies heavily on the window object and DOM, so we MUST load it dynamically
// and disable Server-Side Rendering (SSR) for this component to prevent Next.js build crashes.
const InteractiveTrekMap = dynamic(() => import("./InteractiveTrekMap"), {
  ssr: false,
  loading: () => (
    <div style={{ height: "400px", width: "100%", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#1e1e1e", color: "white", borderRadius: "12px" }}>
      Initializing Map...
    </div>
  ),
});

export default function DynamicTrekMap({ gpxUrl, title }: { gpxUrl?: string; title: string }) {
  return <InteractiveTrekMap gpxUrl={gpxUrl} title={title} />;
}
