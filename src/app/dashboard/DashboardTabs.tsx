"use client";

import { useState } from "react";
import { Calendar, FileText, Package, Clock, CheckCircle, AlertTriangle, XCircle, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Booking {
  _id: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  medicalStatus: "pending" | "review" | "approved";
  trekName: string;
  trekDate: string;
  trekImage: string;
  trekSlug: string;
}

interface Rental {
  _id: string;
  status: "reserved" | "paid" | "returned";
  quantity: number;
  gearName: string;
  gearPrice: number;
  gearImage: string;
}

export default function DashboardTabs({ bookings, rentals }: { bookings: Booking[], rentals: Rental[] }) {
  const [activeTab, setActiveTab] = useState("treks");

  const getStatusColor = (status: string) => {
    switch(status) {
      case "confirmed":
      case "completed":
      case "approved":
      case "paid":
        return "#25D366"; // Green
      case "pending":
      case "review":
      case "reserved":
        return "#F2A900"; // Yellow/Gold
      case "cancelled":
        return "#FF4B4B"; // Red
      default:
        return "#FFF";
    }
  };

  return (
    <div style={{ marginTop: "3rem" }}>
      {/* Tabs Navigation */}
      <div style={{ display: "flex", gap: "1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem", marginBottom: "2rem", overflowX: "auto" }}>
        <button 
          onClick={() => setActiveTab("treks")}
          style={{
            background: "none",
            border: "none",
            color: activeTab === "treks" ? "var(--accent-gold)" : "rgba(255,255,255,0.6)",
            fontSize: "1.1rem",
            fontWeight: activeTab === "treks" ? 700 : 500,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            paddingBottom: "12px",
            position: "relative",
            transition: "color 0.2s"
          }}
        >
          <Calendar size={18} />
          My Treks ({bookings.length})
          {activeTab === "treks" && <div style={{ position: "absolute", bottom: -17, left: 0, right: 0, height: 2, background: "var(--accent-gold)" }} />}
        </button>

        <button 
          onClick={() => setActiveTab("medical")}
          style={{
            background: "none",
            border: "none",
            color: activeTab === "medical" ? "var(--accent-gold)" : "rgba(255,255,255,0.6)",
            fontSize: "1.1rem",
            fontWeight: activeTab === "medical" ? 700 : 500,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            paddingBottom: "12px",
            position: "relative",
            transition: "color 0.2s"
          }}
        >
          <FileText size={18} />
          Medical Forms
          {activeTab === "medical" && <div style={{ position: "absolute", bottom: -17, left: 0, right: 0, height: 2, background: "var(--accent-gold)" }} />}
        </button>

        <button 
          onClick={() => setActiveTab("gear")}
          style={{
            background: "none",
            border: "none",
            color: activeTab === "gear" ? "var(--accent-gold)" : "rgba(255,255,255,0.6)",
            fontSize: "1.1rem",
            fontWeight: activeTab === "gear" ? 700 : 500,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            paddingBottom: "12px",
            position: "relative",
            transition: "color 0.2s"
          }}
        >
          <Package size={18} />
          Rented Gear ({rentals.length})
          {activeTab === "gear" && <div style={{ position: "absolute", bottom: -17, left: 0, right: 0, height: 2, background: "var(--accent-gold)" }} />}
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: "400px" }}>
        
        {/* MY TREKS */}
        {activeTab === "treks" && (
          <div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontFamily: "var(--font-outfit)" }}>Upcoming Adventures</h2>
            
            {bookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(255,255,255,0.02)", borderRadius: "16px", border: "1px dashed rgba(255,255,255,0.1)" }}>
                <Calendar size={48} color="rgba(255,255,255,0.2)" style={{ margin: "0 auto 1rem" }} />
                <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>No treks booked yet!</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "2rem" }}>It looks like you haven't booked any adventures with us yet.</p>
                <Link href="/treks" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  Explore Treks <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {bookings.map((booking) => {
                  const color = getStatusColor(booking.status);
                  return (
                    <div key={booking._id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "1.5rem", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                      <div style={{ width: "150px", height: "150px", borderRadius: "12px", background: "rgba(255,255,255,0.1)", position: "relative", overflow: "hidden", flexShrink: 0 }}>
                        {booking.trekImage ? (
                          <Image src={booking.trekImage} alt={booking.trekName} fill style={{ objectFit: "cover" }} />
                        ) : (
                          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Image</div>
                        )}
                      </div>
                      <div style={{ flex: 1, minWidth: "250px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                          <div>
                            <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-outfit)", marginBottom: "4px" }}>{booking.trekName}</h3>
                            <p style={{ color: "var(--accent-gold)", fontWeight: 600 }}>{booking.trekDate}</p>
                          </div>
                          <span style={{ 
                            background: `rgba(${color === '#25D366' ? '37,211,102' : color === '#F2A900' ? '242,169,0' : '255,75,75'}, 0.15)`, 
                            color: color, 
                            padding: "6px 12px", 
                            borderRadius: "20px", 
                            fontSize: "0.85rem", 
                            fontWeight: 700, 
                            display: "flex", 
                            alignItems: "center", 
                            gap: "6px",
                            textTransform: "capitalize"
                          }}>
                            {booking.status === "confirmed" && <CheckCircle size={14} />}
                            {booking.status === "pending" && <Clock size={14} />}
                            {booking.status === "cancelled" && <XCircle size={14} />}
                            {booking.status}
                          </span>
                        </div>
                        
                        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>
                          {booking.status === "confirmed" ? "Your spot is secured! Please ensure your medical forms are submitted." : "Your booking is pending payment confirmation."}
                        </p>
                        
                        <div style={{ display: "flex", gap: "1rem" }}>
                          <Link href={`/treks/${booking.trekSlug}`} className="btn-primary" style={{ padding: "0.6rem 1.5rem", display: "inline-block" }}>
                            View Trek Info
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* MEDICAL FORMS */}
        {activeTab === "medical" && (
          <div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontFamily: "var(--font-outfit)" }}>Required Forms</h2>
            
            {bookings.length === 0 ? (
               <p style={{ color: "rgba(255,255,255,0.6)" }}>You don't have any medical forms due yet.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {bookings.map(booking => {
                  if (booking.status === "cancelled") return null;
                  
                  const isPending = booking.medicalStatus === "pending";
                  const isApproved = booking.medicalStatus === "approved";
                  
                  return (
                    <div key={`med-${booking._id}`} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${isPending ? 'rgba(242,169,0,0.3)' : 'rgba(255,255,255,0.1)'}`, borderRadius: "16px", padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div style={{ 
                          background: isApproved ? "rgba(37, 211, 102, 0.15)" : "rgba(242, 169, 0, 0.15)", 
                          padding: "1rem", 
                          borderRadius: "12px" 
                        }}>
                          {isApproved ? <CheckCircle size={24} color="#25D366" /> : <AlertTriangle size={24} color="#F2A900" />}
                        </div>
                        <div>
                          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "4px" }}>Medical Waiver for {booking.trekName}</h3>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem" }}>
                            Status: <strong style={{ color: isApproved ? "#25D366" : "#F2A900", textTransform: "capitalize" }}>{booking.medicalStatus}</strong>
                          </p>
                        </div>
                      </div>
                      {!isApproved && (
                        <button className="btn-primary" style={{ padding: "0.6rem 1.5rem" }}>Upload PDF</button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* GEAR */}
        {activeTab === "gear" && (
          <div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", fontFamily: "var(--font-outfit)" }}>Rented Equipment</h2>
            
            {rentals.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(255,255,255,0.02)", borderRadius: "16px", border: "1px dashed rgba(255,255,255,0.1)" }}>
                <Package size={48} color="rgba(255,255,255,0.2)" style={{ margin: "0 auto 1rem" }} />
                <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>No gear rented!</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "2rem" }}>Make your trek easier by renting premium equipment.</p>
                <Link href="/gear" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  Visit Gear Shop <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {rentals.map(rental => {
                  const color = getStatusColor(rental.status);
                  
                  return (
                    <div key={rental._id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <div style={{ width: "60px", height: "60px", borderRadius: "8px", background: "rgba(255,255,255,0.1)", position: "relative", overflow: "hidden" }}>
                          {rental.gearImage ? (
                            <Image src={rental.gearImage} alt={rental.gearName} fill style={{ objectFit: "cover" }} />
                          ) : (
                            <Package size={24} color="white" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
                          )}
                        </div>
                        <div>
                          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "4px" }}>{rental.gearName} (x{rental.quantity})</h3>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem" }}>Will be provided to you at basecamp.</p>
                        </div>
                      </div>
                      <span style={{ color: color, fontWeight: 700, textTransform: "capitalize" }}>
                        {rental.status} (₹{rental.gearPrice * rental.quantity})
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
