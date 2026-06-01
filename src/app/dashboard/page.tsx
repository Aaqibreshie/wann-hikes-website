import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { client } from "@/sanity/lib/client";
import DashboardTabs from "./DashboardTabs";

export default async function DashboardPage() {
  const user = await currentUser();
  
  if (!user) {
    redirect("/sign-in");
  }

  const email = user.emailAddresses[0]?.emailAddress;

  const bookings = await client.fetch(`
    *[_type == "booking" && userEmail == $email] | order(_createdAt desc) {
      _id,
      status,
      medicalStatus,
      "trekName": trek->title,
      "trekDate": trek->date,
      "trekImage": trek->image.asset->url,
      "trekSlug": trek->slug.current
    }
  `, { email });

  const rentals = await client.fetch(`
    *[_type == "rental" && userEmail == $email] | order(_createdAt desc) {
      _id,
      status,
      quantity,
      "gearName": gear->name,
      "gearPrice": gear->price,
      "gearImage": gear->image.asset->url
    }
  `, { email });

  return (
    <div style={{ minHeight: "100vh", paddingTop: "8rem", paddingBottom: "6rem", background: "var(--bg-dark)", color: "var(--text-inverse)" }}>
      <div className="container" style={{ maxWidth: "1000px" }}>
        
        {/* Welcome Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}>
          {user.imageUrl ? (
            <img 
              src={user.imageUrl} 
              alt="Profile" 
              style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--accent-gold)" }} 
            />
          ) : (
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "2px solid var(--accent-gold)" }} />
          )}
          
          <div>
            <h1 style={{ fontFamily: "var(--font-outfit)", fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>
              Welcome back, {user.firstName || "Adventurer"}!
            </h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.1rem", marginTop: "4px" }}>
              Ready for your next expedition?
            </p>
          </div>
        </div>

        {/* Dashboard Content */}
        <DashboardTabs bookings={bookings} rentals={rentals} />
        
      </div>
    </div>
  );
}
