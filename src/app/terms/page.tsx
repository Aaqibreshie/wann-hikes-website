import {
  CreditCard,
  HeartPulse,
  Route,
  ShieldAlert,
  TreePine,
} from "lucide-react";

const sections = [
  {
    id: 1,
    icon: CreditCard,
    title: "Booking & Payment",
    items: [
      "A non-refundable advance payment of ₹3,000 per person is required to confirm your booking.",
      "The remaining balance must be paid in full at least 15 days before the scheduled trek start date.",
      "Payments can be made via UPI, bank transfer, or any supported online gateway.",
      "A booking confirmation email with a unique trek ID will be sent once the advance is received.",
      "Group bookings (5+ trekkers) may be eligible for special pricing — contact us for details.",
    ],
  },
  {
    id: 2,
    icon: HeartPulse,
    title: "Health & Fitness",
    items: [
      "All trekkers must carry a valid medical fitness certificate issued within the last 6 months.",
      "Pre-existing medical conditions, allergies, and ongoing medications must be disclosed at the time of registration.",
      "Trekkers must have a baseline fitness level; we recommend a minimum 4-week cardiovascular preparation plan before any high-altitude trek.",
      "Wann Hike reserves the right to deny participation if a trekker's health condition poses a risk to themselves or the group.",
      "Altitude sickness can affect anyone regardless of fitness. Our guides are trained to identify symptoms and will take necessary action, including evacuation if needed.",
    ],
  },
  {
    id: 3,
    icon: Route,
    title: "Trek Modifications",
    items: [
      "Wann Hike reserves the right to modify, shorten, or cancel any trek itinerary due to weather, trail conditions, or safety concerns.",
      "Alternate routes or campsites may be used at the trek leader's discretion to ensure group safety.",
      "In the event of a shortened or modified trek, no partial refunds will be issued for the days affected, as the modification is made in the interest of safety.",
      "If a trek is cancelled entirely by Wann Hike before departure, trekkers will receive a full refund or the option to reschedule at no additional cost.",
      "Trekkers must follow the designated itinerary and are not permitted to deviate from the group without explicit permission from the trek leader.",
    ],
  },
  {
    id: 4,
    icon: ShieldAlert,
    title: "Liability",
    items: [
      "Trekking is an inherently adventurous activity. Wann Hike, its guides, and staff shall not be held liable for injuries, loss of property, or fatalities caused by natural events, personal negligence, or unforeseen circumstances.",
      "Trekkers participate at their own risk and are strongly advised to obtain comprehensive travel and adventure-sports insurance before the trek.",
      "Wann Hike's liability is limited to the trek fee paid and does not extend to consequential losses, travel costs, or medical expenses.",
      "Emergency evacuation costs (helicopter rescue, medical transport) are the trekker's responsibility unless covered by their insurance.",
      "All trekkers will be required to sign a liability waiver and indemnity form before the trek commences.",
    ],
  },
  {
    id: 5,
    icon: TreePine,
    title: "Code of Conduct",
    items: [
      "Leave No Trace — carry all waste back with you. Do not litter on trails, campsites, or water sources.",
      "Follow your trek leader's instructions at all times. Their decisions regarding safety, pace, and route are final.",
      "Respect local culture, customs, and communities. Do not photograph people without their consent.",
      "Consumption of alcohol, tobacco products, or any recreational substances is strictly prohibited during the trek.",
      "Campfire policies, noise levels, and campsite rules set by the trek leader must be adhered to at all times.",
      "Any trekker found violating the code of conduct may be asked to leave the trek immediately, without refund.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div
      style={{
        background: "var(--bg-dark)",
        color: "var(--text-inverse)",
        minHeight: "100vh",
        padding: "6rem 2rem 5rem",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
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
            Legal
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
            Terms &amp; Conditions
          </h1>
          <p
            style={{
              maxWidth: 580,
              margin: "0 auto",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Please read these terms carefully before booking a trek with Wann
            Hike. By completing your registration you agree to these conditions.
          </p>
        </div>

        {/* Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {sections.map((section) => (
            <div
              key={section.id}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: "2rem 2rem 1.75rem",
              }}
            >
              {/* Section header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(245,182,66,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <section.icon size={24} color="var(--accent-gold)" />
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--accent-gold)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    SECTION {section.id}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      marginTop: "0.1rem",
                    }}
                  >
                    {section.title}
                  </h2>
                </div>
              </div>

              {/* Items */}
              <ol
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                }}
              >
                {section.items.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.85rem",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      color: "rgba(255,255,255,0.75)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        color: "var(--accent-gold)",
                        background: "rgba(245,182,66,0.1)",
                        borderRadius: 6,
                        padding: "0.15rem 0.55rem",
                        marginTop: "0.15rem",
                        flexShrink: 0,
                      }}
                    >
                      {section.id}.{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.25rem 1.75rem",
            background: "rgba(255,255,255,0.04)",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(255,255,255,0.55)" }}>
            Last updated: May 2026. These terms are governed by the laws of India.
            For questions, reach us at{" "}
            <span style={{ color: "var(--accent-gold)", fontWeight: 600 }}>
              legal@wannhike.com
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
