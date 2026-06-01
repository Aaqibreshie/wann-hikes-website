"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

interface GearItem {
  _id: string;
  name: string;
  type: "rent" | "buy";
  price: number;
  description: string;
  imageUrl: string;
  features?: string[];
}

export default function GearCatalog({ inventory }: { inventory: GearItem[] }) {
  const [activeTab, setActiveTab] = useState<"rent" | "buy">("rent");
  
  const filteredGear = inventory.filter(item => item.type === activeTab);

  const handleWhatsApp = (item: GearItem) => {
    const phone = "917780883029";
    const action = item.type === "rent" ? "renting" : "buying";
    const message = encodeURIComponent(`Hi Wann Hike! I'm interested in ${action} the "${item.name}" listed for ₹${item.price}. Could you provide more details?`);
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <div style={{ marginBottom: "5rem" }}>
      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "3rem" }}>
        <button
          onClick={() => setActiveTab("rent")}
          style={{
            padding: "0.75rem 2rem",
            fontSize: "1.1rem",
            fontWeight: 600,
            borderRadius: "30px",
            background: activeTab === "rent" ? "var(--accent-gold)" : "rgba(255,255,255,0.05)",
            color: activeTab === "rent" ? "var(--text-primary)" : "var(--text-inverse)",
            border: activeTab === "rent" ? "none" : "1px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Rent Gear
        </button>
        <button
          onClick={() => setActiveTab("buy")}
          style={{
            padding: "0.75rem 2rem",
            fontSize: "1.1rem",
            fontWeight: 600,
            borderRadius: "30px",
            background: activeTab === "buy" ? "var(--accent-gold)" : "rgba(255,255,255,0.05)",
            color: activeTab === "buy" ? "var(--text-primary)" : "var(--text-inverse)",
            border: activeTab === "buy" ? "none" : "1px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Buy Gear
        </button>
      </div>

      {/* Grid */}
      {filteredGear.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", background: "rgba(255,255,255,0.05)", borderRadius: "16px" }}>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem" }}>
            No gear currently listed for {activeTab === "rent" ? "rental" : "sale"}. Check back soon!
          </p>
        </div>
      ) : (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
          gap: "2rem" 
        }}>
          {filteredGear.map((item) => (
            <div key={item._id} style={{ 
              background: "rgba(255,255,255,0.03)", 
              border: "1px solid rgba(255,255,255,0.1)", 
              borderRadius: "16px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column"
            }}>
              <div style={{ position: "relative", width: "100%", height: "240px", background: "#f5f5f5" }}>
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt={item.name} fill style={{ objectFit: "cover" }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>No Image</div>
                )}
                <div style={{ 
                  position: "absolute", 
                  top: "12px", 
                  right: "12px", 
                  background: "rgba(0,0,0,0.7)",
                  backdropFilter: "blur(4px)",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  fontWeight: 700,
                  color: "white"
                }}>
                  ₹{item.price}{item.type === "rent" ? " / day" : ""}
                </div>
              </div>
              
              <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem", fontFamily: "var(--font-outfit)" }}>{item.name}</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", lineHeight: 1.5, marginBottom: "1.5rem", flex: 1 }}>
                  {item.description}
                </p>
                
                {item.features && item.features.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.5rem" }}>
                    {item.features.map(feat => (
                      <span key={feat} style={{ 
                        fontSize: "0.75rem", 
                        background: "rgba(255,255,255,0.1)", 
                        padding: "4px 8px", 
                        borderRadius: "4px" 
                      }}>
                        {feat}
                      </span>
                    ))}
                  </div>
                )}
                
                <button 
                  onClick={() => handleWhatsApp(item)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "#25D366", // WhatsApp Green
                    color: "white",
                    padding: "0.8rem",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "1rem",
                    cursor: "pointer",
                    transition: "opacity 0.2s"
                  }}
                  onMouseOver={(e) => e.currentTarget.style.opacity = "0.9"}
                  onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                >
                  <MessageCircle size={20} />
                  {item.type === "rent" ? "Rent via WhatsApp" : "Buy via WhatsApp"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
