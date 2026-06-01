import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Calendar, Users } from "lucide-react";
import styles from "./page.module.css";
import upcomingStyles from "./upcoming.module.css";
import featuredStyles from "./featured.module.css";
import { IMAGES } from "@/lib/images";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

export default async function Home() {
  // Fetch upcoming treks from Sanity
  const upcomingTreks = await client.fetch(`
    *[_type == "upcomingTrek"] | order(_createdAt asc)[0...3] {
      _id,
      title,
      "slug": slug.current,
      date,
      status,
      statusColor,
      image
    }
  `);
  return (
    <div className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image 
          src={IMAGES.hero}
          alt="Turquoise mountain lake in Kashmir"
          fill
          priority
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay}></div>
        
        <h1 className={styles.heroTitle}>Conquer<br/>the Valley.</h1>
        <p className={styles.heroSubtitle}>Join Wann Hike for unforgettable Kashmir treks.</p>
        
        <div className={styles.scrollIndicator}>
          <p>Scroll Down</p>
          <ChevronDown size={24} />
        </div>
      </section>
      
      {/* Upcoming Group Treks */}
      <section className={upcomingStyles.section}>
        <div className="container">
          <h2 className={upcomingStyles.heading}>Upcoming Group Treks</h2>
          <p className={upcomingStyles.subheading}>UPCOMING TREKS: JOIN A GROUP</p>
          
          <div className={upcomingStyles.grid}>
            {upcomingTreks.map((trek: any) => (
              <Link href={`/treks/${trek.slug}`} key={trek._id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={upcomingStyles.card}>
                  <div className={upcomingStyles.imageWrapper}>
                    <Image src={urlForImage(trek.image)?.url() || ""} alt={trek.title} fill className={upcomingStyles.image} sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className={upcomingStyles.content}>
                    <h3>{trek.title}</h3>
                    <div className={upcomingStyles.details}>
                      <div className={upcomingStyles.date}>
                        <Calendar size={18} />
                        <span>{trek.date}</span>
                      </div>
                    </div>
                    <div className={upcomingStyles.footer}>
                      <div className={upcomingStyles.avatars}>
                        <Users size={16} />
                      </div>
                      <span className={upcomingStyles.status} style={{ color: trek.statusColor }}>
                        {trek.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className={upcomingStyles.actionContainer}>
            <Link href="/treks" className={upcomingStyles.darkBtn} style={{ textDecoration: 'none', display: 'inline-block' }}>
              VIEW ALL UPCOMING TREKS
            </Link>
          </div>
        </div>
      </section>
      
      {/* Featured Treks */}
      <section className={featuredStyles.section}>
        <div className="container">
          <h2 className={featuredStyles.heading}>Featured Treks</h2>
          <div className={featuredStyles.grid}>
            <Link href="/treks/tarsar" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className={featuredStyles.card}>
                <Image src={IMAGES.tarsar} alt="Tarsar Marsar" fill className={featuredStyles.image} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={featuredStyles.overlay}>
                  <h3>Tarsar Marsar Trek</h3>
                  <span className={featuredStyles.difficulty}>Moderate</span>
                  <p>Tarsar Marsar Trek is an exploration of the alpine twin lakes in the pristine valleys of Kashmir.</p>
                </div>
              </div>
            </Link>
            
            <Link href="/treks/kgl" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className={featuredStyles.card}>
                <Image src={IMAGES.kgl} alt="Kashmir Great Lakes" fill className={featuredStyles.image} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={featuredStyles.overlay}>
                  <h3>Great Lakes of Kashmir</h3>
                  <span className={featuredStyles.difficulty}>Moderate</span>
                  <p>A classic multi-lake view. The greatest lakes of Kashmir nestled between high mountain passes.</p>
                </div>
              </div>
            </Link>
            
            <Link href="/treks/kolahoi" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className={featuredStyles.card}>
                <Image src={IMAGES.kolahoi} alt="Kolahoi Glacier" fill className={featuredStyles.image} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={featuredStyles.overlay}>
                  <h3>Kolahoi Glacier Trek</h3>
                  <span className={featuredStyles.difficulty}>Moderate</span>
                  <p>Continuously explore the Kolahoi glacier trek, huge ice fields, and towering peaks.</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
