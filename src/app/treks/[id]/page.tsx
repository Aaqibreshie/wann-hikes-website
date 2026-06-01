import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";
import { getTrekById } from "@/lib/treks";
import { TREK_MAPS } from "@/lib/trek-maps";
import { client } from "@/sanity/lib/client";
import DynamicTrekMap from "@/components/DynamicTrekMap";

export default async function TrekDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Try to fetch from Sanity first
  const sanityTrek = await client.fetch(`
    *[_type == "trekDetails" && slug.current == $id][0] {
      title,
      altitude,
      duration,
      distance,
      difficulty,
      startLocation,
      bestTime,
      "image": coverImage.asset->url,
      itinerary,
      "gpxUrl": gpxFile.asset->url
    }
  `, { id });

  // If found in Sanity CRM, render the modern interactive layout
  if (sanityTrek) {
    return (
      <div className={styles.detailsSection} style={{ padding: 0 }}>
        {/* Full Width Hero Image */}
        {sanityTrek.image && (
          <div className={styles.heroBanner}>
            <Image src={sanityTrek.image} alt={sanityTrek.title} fill style={{ objectFit: "cover" }} priority />
            <div className={styles.heroOverlay}></div>
            <div className={`container ${styles.heroContent}`}>
               <h1 className={styles.heroTitle}>{sanityTrek.title}</h1>
            </div>
          </div>
        )}

        <div className="container" style={{ padding: '4rem 15px' }}>
          {/* Fallback title if no image */}
          {!sanityTrek.image && <h1 className={styles.title}>{sanityTrek.title}</h1>}

          <div className={styles.splitLayout}>
            {/* ── Left: Interactive Topographic Map ── */}
            <div className={styles.leftCol}>
              <div className={styles.mapCard} style={{ padding: 0, overflow: 'hidden' }}>
                <DynamicTrekMap gpxUrl={sanityTrek.gpxUrl} title={sanityTrek.title} />
              </div>
            </div>

            {/* ── Right: Stats + Itinerary ── */}
            <div className={styles.rightCol}>
              <div className={styles.statsBar}>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>Altitude</div>
                  <div className={styles.statValue}>{sanityTrek.altitude || "N/A"}</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>Duration</div>
                  <div className={styles.statValue}>{sanityTrek.duration || "N/A"}</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>Distance</div>
                  <div className={styles.statValue}>{sanityTrek.distance || "N/A"}</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>Difficulty</div>
                  <div className={styles.statValue}>{sanityTrek.difficulty || "N/A"}</div>
                </div>
              </div>

              {sanityTrek.itinerary && (
                <div className={styles.itinerary}>
                  {sanityTrek.itinerary.map((day: any) => (
                    <div key={day.day} className={styles.dayItem}>
                      <div className={styles.dayDot} />
                      <div className={styles.dayText}>
                        <strong>Day {day.day}:</strong> {day.title}
                        {day.distance && <span className={styles.dayDistance}> ({day.distance})</span>}
                        {day.description && <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '4px' }}>{day.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Link href="/reserve" className={styles.bookBtn}>
                Reserve Your Spot
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback to local hardcoded data for treks not yet migrated to Sanity
  const trek = getTrekById(id);
  if (!trek) notFound();

  const mapData = TREK_MAPS[id];

  return (
    <div className={styles.detailsSection}>
      <div className="container">
        <h1 className={styles.title}>{trek.name}</h1>

        <div className={styles.splitLayout}>
          {/* ── Left: Topographic SVG Map (Legacy) ── */}
          <div className={styles.leftCol}>
            <div className={styles.mapCard}>
              <svg className={styles.topoSvg} viewBox="0 0 500 520" xmlns="http://www.w3.org/2000/svg">
                {/* Generic contour lines background */}
                <g stroke="#C8BDA8" strokeWidth="0.7" fill="none" opacity="0.5">
                  <ellipse cx="250" cy="260" rx="235" ry="235" />
                  <ellipse cx="250" cy="260" rx="200" ry="200" />
                  <ellipse cx="250" cy="260" rx="165" ry="165" />
                  <ellipse cx="250" cy="260" rx="130" ry="130" />
                  <ellipse cx="250" cy="260" rx="95" ry="95" />
                  <ellipse cx="250" cy="260" rx="60" ry="60" />
                  <ellipse cx="250" cy="260" rx="30" ry="30" />
                  <ellipse cx="160" cy="380" rx="80" ry="60" />
                  <ellipse cx="160" cy="380" rx="50" ry="35" />
                  <ellipse cx="160" cy="380" rx="22" ry="14" />
                  <ellipse cx="370" cy="170" rx="65" ry="48" />
                  <ellipse cx="370" cy="170" rx="38" ry="25" />
                  <ellipse cx="370" cy="170" rx="15" ry="10" />
                  <ellipse cx="120" cy="180" rx="48" ry="35" />
                  <ellipse cx="120" cy="180" rx="22" ry="15" />
                </g>

                {/* Blue lakes — unique per trek */}
                {mapData?.lakes.map((lake, i) => (
                  <g key={i}>
                    <ellipse cx={lake.cx} cy={lake.cy} rx={lake.rx} ry={lake.ry} fill="#7EB8D8" opacity="0.65" />
                    {lake.label && (
                      <text x={lake.cx - lake.rx} y={lake.cy - lake.ry - 4} fontSize="9" fill="#5A8BAA" fontWeight="600">
                        {lake.label}
                      </text>
                    )}
                  </g>
                ))}

                {/* Red route path — unique per trek */}
                {mapData && (
                  <path
                    d={mapData.routePath}
                    stroke="#D94444"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Waypoint dots and labels — unique per trek */}
                {mapData?.waypoints.map((wp, i) => (
                  <g key={i}>
                    <circle cx={wp.x} cy={wp.y} r={wp.isStart || wp.isEnd ? 5 : 4} fill="#D94444" />
                    {(!wp.label.includes("return") && !wp.label.includes("Return")) && (
                      <text
                        x={wp.x + (wp.x > 300 ? -60 : 10)}
                        y={wp.y + (wp.y > 400 ? 18 : -8)}
                        fontSize={wp.isStart || wp.isEnd ? "12" : "11"}
                        fontWeight="700"
                        fill="#3A3226"
                      >
                        {wp.label}
                      </text>
                    )}
                  </g>
                ))}
              </svg>

              <div className={`${styles.embeddedPhoto} ${styles.photo1}`}>
                <Image src={trek.image} alt={trek.name} fill style={{ objectFit: "cover" }} sizes="150px" />
                <div className={styles.photoLabel}>{trek.name}</div>
              </div>
            </div>
          </div>

          {/* ── Right: Stats + Itinerary + Elevation ── */}
          <div className={styles.rightCol}>
            <div className={styles.statsBar}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Altitude</div>
                <div className={styles.statValue}>{trek.altitude}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Duration</div>
                <div className={styles.statValue}>{trek.duration}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Distance</div>
                <div className={styles.statValue}>{trek.distance}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Difficulty</div>
                <div className={styles.statValue}>{trek.difficulty}</div>
              </div>
            </div>

            <div className={styles.itinerary}>
              {trek.itinerary.map((day) => (
                <div key={day.day} className={styles.dayItem}>
                  <div className={styles.dayDot} />
                  <div className={styles.dayText}>
                    <strong>Day {day.day}:</strong> {day.title}
                    {day.distance && <span className={styles.dayDistance}> ({day.distance})</span>}
                  </div>
                </div>
              ))}
            </div>

            <Link href="/reserve" className={styles.bookBtn}>
              Reserve Your Spot
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
