import {
  Tent,
  Snowflake,
  Mountain,
  Shield,
  HeartPulse,
  CookingPot,
  Footprints,
  Shirt,
  CloudRain,
  Sun,
  GlassWater,
  Pill,
  Flashlight,
  Backpack,
} from "lucide-react";
import { client } from "@/sanity/lib/client";
import GearCatalog from "@/components/GearCatalog";

const providedGear = [
  { icon: Tent, name: "Tents (4-Season)", desc: "High-altitude alpine tents rated for extreme weather" },
  { icon: Snowflake, name: "Sleeping Bags (-10°C)", desc: "Down-filled sleeping bags for sub-zero nights" },
  { icon: Mountain, name: "Trekking Poles", desc: "Adjustable carbon-fibre poles for stability" },
  { icon: Footprints, name: "Crampons / Microspikes", desc: "Snow and ice traction devices for safe passage" },
  { icon: HeartPulse, name: "First Aid Kit", desc: "Comprehensive medical supplies & oxygen cylinder" },
  { icon: CookingPot, name: "Kitchen Equipment", desc: "Stoves, utensils, and everything for hot meals on the trail" },
];

const bringYourOwn = [
  { icon: Footprints, name: "Trekking Shoes", desc: "Waterproof, ankle-high boots — broken in before the trek" },
  { icon: Shirt, name: "Layered Clothing", desc: "Base layer, insulation, and outer shell for changing weather" },
  { icon: CloudRain, name: "Rain Jacket", desc: "Lightweight, packable waterproof jacket" },
  { icon: Sun, name: "Sunscreen & Sunglasses", desc: "UV-protection essentials for high-altitude sun" },
  { icon: GlassWater, name: "Water Bottle (1 L min)", desc: "Durable bottle — hydration packs also recommended" },
  { icon: Pill, name: "Personal Medications", desc: "Any prescriptions or altitude-sickness preventives" },
  { icon: Flashlight, name: "Headlamp", desc: "Hands-free lighting with extra batteries" },
  { icon: Backpack, name: "Daypack (30 – 40 L)", desc: "Comfortable pack to carry daily essentials on trail" },
];

export default async function GearPage() {
  const inventory = await client.fetch(`
    *[_type == "gearItem"] | order(name asc) {
      _id,
      name,
      type,
      price,
      description,
      "imageUrl": image.asset->url,
      features
    }
  `);

  return (
    <div
      style={{
        background: "var(--bg-dark)",
        color: "var(--text-inverse)",
        minHeight: "100vh",
        padding: "6rem 2rem 5rem",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "0.85rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent-gold)",
              marginBottom: "0.75rem",
            }}
          >
            Be Prepared
          </p>
          <h1
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: "1.25rem",
            }}
          >
            Gear &amp; Equipment
          </h1>
          <p
            style={{
              maxWidth: 620,
              margin: "0 auto",
              fontSize: "1.1rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            We supply high-quality mountaineering gear so you can focus on the
            adventure. Here&rsquo;s what&rsquo;s covered and what you should pack.
          </p>
        </div>

        {/* Dynamic Gear Catalog */}
        <GearCatalog inventory={inventory} />

        {/* Two-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "2.5rem",
          }}
        >
          {/* Provided by Wann Hike */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.75rem",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "var(--accent-gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Shield size={20} color="#1A1A1A" />
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                }}
              >
                Provided by Wann Hike
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {providedGear.map((item) => (
                <div
                  key={item.name}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    padding: "1.25rem 1.5rem",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1rem",
                    transition: "background 0.2s",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: "rgba(245,182,66,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={22} color="var(--accent-gold)" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        marginBottom: "0.3rem",
                      }}
                    >
                      {item.name}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* You Should Bring */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.75rem",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "var(--text-inverse)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Backpack size={20} color="#1A1A1A" />
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                }}
              >
                You Should Bring
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {bringYourOwn.map((item) => (
                <div
                  key={item.name}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    padding: "1.25rem 1.5rem",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1rem",
                    transition: "background 0.2s",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={22} color="rgba(255,255,255,0.85)" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        marginBottom: "0.3rem",
                      }}
                    >
                      {item.name}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div
          style={{
            marginTop: "3.5rem",
            padding: "1.5rem 2rem",
            background: "rgba(245,182,66,0.08)",
            border: "1px solid rgba(245,182,66,0.2)",
            borderRadius: 14,
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "rgba(255,255,255,0.8)" }}>
            <strong style={{ color: "var(--accent-gold)" }}>Pro Tip:</strong> Break in
            your trekking shoes at least 2 weeks before the trek. Blisters on day one
            can turn an epic adventure into an ordeal. Need help choosing gear?{" "}
            <span style={{ color: "var(--accent-gold)", fontWeight: 600 }}>
              Reach out to our team
            </span>{" "}
            — we&rsquo;re happy to advise.
          </p>
        </div>
      </div>
    </div>
  );
}
