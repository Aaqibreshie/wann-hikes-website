"use client";

import dynamic from "next/dynamic";

const CatalogMap = dynamic(() => import("./CatalogMap"), {
  ssr: false,
  loading: () => (
    <div style={{ height: "500px", width: "100%", borderRadius: "16px", backgroundColor: "#1e1e1e", display: "flex", justifyContent: "center", alignItems: "center", color: "white" }}>
      Initializing Map Engine...
    </div>
  ),
});

export default function DynamicCatalogMap() {
  return <CatalogMap />;
}
