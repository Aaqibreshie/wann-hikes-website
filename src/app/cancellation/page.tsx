import {
  CalendarClock,
  Users,
  CloudLightning,
  ArrowRightLeft,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const refundTiers = [
  {
    window: "30+ days before",
    refund: "Full Refund",
    detail: "Minus ₹500 processing fee",
    color: "#22C55E",
    bg: "rgba(34,197,94,0.12)",
    border: "rgba(34,197,94,0.25)",
    icon: CheckCircle2,
  },
  {
    window: "15 – 30 days",
    refund: "50% Refund",
    detail: "Half your trek fee returned",
    color: "#EAB308",
    bg: "rgba(234,179,8,0.12)",
    border: "rgba(234,179,8,0.25)",
    icon: CheckCircle2,
  },
  {
    window: "7 – 15 days",
    refund: "25% Refund",
    detail: "Partial refund only",
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    border: "rgba(249,115,22,0.25)",
    icon: CheckCircle2,
  },
  {
    window: "Less than 7 days",
    refund: "No Refund",
    detail: "Cancellation not eligible",
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.2)",
    icon: XCircle,
  },
  {
    window: "No-Show",
    refund: "No Refund",
    detail: "Full fee forfeited",
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.2)",
    icon: XCircle,
  },
];

const additionalPolicies = [
  {
    icon: ArrowRightLeft,
    title: "Date Transfers",
    items: [
      "You can transfer your booking to another trek date free of charge, provided you notify us at least 15 days before the original departure date.",
      "Date transfers are subject to availability on the new date.",
      "Each booking is eligible for one free date transfer. Any subsequent transfer will incur a ₹500 administrative fee.",
      "If the new trek date has a different price, you will need to pay the difference or receive a credit for future bookings.",
    ],
  },
  {
    icon: Users,
    title: "Group Cancellations",
    items: [
      "For group bookings (5+ trekkers), the same refund tiers above apply to each individual cancellation.",
      "If the entire group cancels, the group leader should notify us and refunds will be processed to each member individually.",
      "Partial group cancellations do not affect the remaining members' bookings or pricing.",
    ],
  },
  {
    icon: CloudLightning,
    title: "Weather-Related Cancellations",
    items: [
      "If Wann Hike cancels a trek due to severe weather, natural disasters, or unsafe trail conditions, you will receive a full refund or the option to reschedule to any available date at no extra cost.",
      "The decision to cancel for weather reasons is made solely by Wann Hike's trek operations team and is final.",
      "If a trek is shortened mid-way due to weather, no partial refunds will be issued, but affected trekkers may receive a discount code for a future trek.",
    ],
  },
];

export default function CancellationPage() {
  return (
    <div
      style={{
        background: "var(--bg-dark)",
        color: "var(--text-inverse)",
        minHeight: "100vh",
        padding: "6rem 2rem 5rem",
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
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
            Policies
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
            Cancellation &amp; Refund Policy
          </h1>
          <p
            style={{
              maxWidth: 600,
              margin: "0 auto",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            We understand plans change. Here&rsquo;s our transparent refund
            structure so there are no surprises.
          </p>
        </div>

        {/* Refund Tiers */}
        <div style={{ marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.75rem",
            }}
          >
            <CalendarClock size={22} color="var(--accent-gold)" />
            <h2
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "1.35rem",
                fontWeight: 700,
              }}
            >
              Refund Timeline
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {refundTiers.map((tier, idx) => (
              <div
                key={idx}
                style={{
                  background: tier.bg,
                  border: `1px solid ${tier.border}`,
                  borderRadius: 14,
                  padding: "1.25rem 1.75rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                  flexWrap: "wrap",
                }}
              >
                {/* Color bar */}
                <div
                  style={{
                    width: 4,
                    height: 44,
                    borderRadius: 4,
                    background: tier.color,
                    flexShrink: 0,
                  }}
                />

                {/* Icon */}
                <tier.icon size={22} color={tier.color} style={{ flexShrink: 0 }} />

                {/* Window */}
                <div style={{ minWidth: 160, flexShrink: 0 }}>
                  <p
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "var(--text-inverse)",
                    }}
                  >
                    {tier.window}
                  </p>
                </div>

                {/* Refund badge */}
                <span
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: tier.color,
                    background: `${tier.color}18`,
                    border: `1px solid ${tier.color}40`,
                    borderRadius: 8,
                    padding: "0.3rem 0.85rem",
                    flexShrink: 0,
                  }}
                >
                  {tier.refund}
                </span>

                {/* Detail */}
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.55)",
                    marginLeft: "auto",
                  }}
                >
                  {tier.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.08)",
            margin: "0 0 3rem",
          }}
        />

        {/* Additional Policies */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {additionalPolicies.map((policy, idx) => (
            <div
              key={idx}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: "2rem 2rem 1.75rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  marginBottom: "1.25rem",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "rgba(245,182,66,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <policy.icon size={22} color="var(--accent-gold)" />
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                  }}
                >
                  {policy.title}
                </h2>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                {policy.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      color: "rgba(255,255,255,0.72)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "var(--accent-gold)",
                        marginTop: "0.6rem",
                        flexShrink: 0,
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.25rem 1.75rem",
            background: "rgba(245,182,66,0.06)",
            border: "1px solid rgba(245,182,66,0.15)",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>
            Refunds are processed within 7 – 10 business days to the original payment
            method. For any queries, write to{" "}
            <span style={{ color: "var(--accent-gold)", fontWeight: 600 }}>
              support@wannhike.com
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
