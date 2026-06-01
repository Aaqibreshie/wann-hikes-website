import Image from "next/image";
import styles from "./page.module.css";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

export default async function Gallery() {
  // Fetch gallery groups from Sanity
  const galleryGroups = await client.fetch(`
    *[_type == "galleryGroup"] | order(_createdAt desc) {
      _id,
      title,
      date,
      span,
      images[] {
        _key,
        alt,
        asset
      }
    }
  `);

  return (
    <div className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>The Kashmir Canvas</h1>
          <p className={styles.subtitle}>
            A visual journey through the most pristine alpine lakes, sweeping valleys, and rugged glaciers in the Himalayas.
          </p>
        </div>
      </div>

      <div className={styles.galleryContainer}>
        {galleryGroups.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "#888" }}>
            <p>No gallery groups available yet. Add some in the Admin Dashboard!</p>
          </div>
        ) : (
          galleryGroups.map((group: any) => (
            <div key={group._id} style={{ marginBottom: "6rem" }}>
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-outfit)", color: "#fff", marginBottom: "0.5rem" }}>
                  {group.title}
                </h2>
                <p style={{ color: "var(--accent-gold)", fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "2px" }}>
                  {group.date}
                </p>
              </div>

              <div className={styles.masonryGrid}>
                {group.images && group.images.map((img: any) => (
                  <div 
                    key={img._key} 
                    className={`${styles.masonryItem} ${styles[group.span]}`}
                  >
                    <Image 
                      src={urlForImage(img)?.url() || ""} 
                      alt={img.alt || "Gallery Image"} 
                      fill 
                      className={styles.image}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className={styles.overlay}>
                      <span className={styles.overlayText}>{img.alt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
