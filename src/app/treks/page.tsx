"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import styles from "./page.module.css";
import { ALL_TREKS } from "@/lib/treks";
import DynamicCatalogMap from "@/components/DynamicCatalogMap";

export default function TrekCatalog() {
  const [diffFilter, setDiffFilter] = useState("all");
  const [durFilter, setDurFilter] = useState("all");
  const [diffOpen, setDiffOpen] = useState(false);
  const [durOpen, setDurOpen] = useState(false);

  const difficultyOptions = ["all", "Easy", "Moderate", "Difficult"];
  const durationOptions = ["all", "1-3 Days", "4-6 Days", "7+ Days"];

  const filtered = ALL_TREKS.filter((trek) => {
    // Difficulty filter
    if (diffFilter !== "all") {
      const d = trek.difficulty.toLowerCase();
      if (diffFilter === "Easy" && !d.includes("easy")) return false;
      if (diffFilter === "Moderate" && !d.includes("moderate")) return false;
      if (diffFilter === "Difficult" && !d.includes("difficult")) return false;
    }
    // Duration filter
    if (durFilter !== "all") {
      const days = parseInt(trek.duration);
      if (durFilter === "1-3 Days" && days > 3) return false;
      if (durFilter === "4-6 Days" && (days < 4 || days > 6)) return false;
      if (durFilter === "7+ Days" && days < 7) return false;
    }
    return true;
  });

  return (
    <div className={styles.catalogSection}>
      <div className="container">
        <div style={{ marginBottom: '3rem' }}>
          <DynamicCatalogMap />
        </div>
        <div className={styles.header}>
          <h1 className={styles.title}>Trek Catalog</h1>
          <div className={styles.filters}>
            {/* Difficulty dropdown */}
            <div className={styles.filterWrapper}>
              <button
                className={styles.filterGroup}
                onClick={() => { setDiffOpen(!diffOpen); setDurOpen(false); }}
              >
                <span>{diffFilter === "all" ? "Difficulty" : diffFilter}</span>
                <ChevronDown size={16} />
              </button>
              {diffOpen && (
                <div className={styles.dropdown}>
                  {difficultyOptions.map((opt) => (
                    <button
                      key={opt}
                      className={`${styles.dropdownItem} ${diffFilter === opt ? styles.dropdownItemActive : ""}`}
                      onClick={() => { setDiffFilter(opt); setDiffOpen(false); }}
                    >
                      {opt === "all" ? "All Difficulties" : opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Duration dropdown */}
            <div className={styles.filterWrapper}>
              <button
                className={styles.filterGroup}
                onClick={() => { setDurOpen(!durOpen); setDiffOpen(false); }}
              >
                <span>{durFilter === "all" ? "Duration" : durFilter}</span>
                <ChevronDown size={16} />
              </button>
              {durOpen && (
                <div className={styles.dropdown}>
                  {durationOptions.map((opt) => (
                    <button
                      key={opt}
                      className={`${styles.dropdownItem} ${durFilter === opt ? styles.dropdownItemActive : ""}`}
                      onClick={() => { setDurFilter(opt); setDurOpen(false); }}
                    >
                      {opt === "all" ? "All Durations" : opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          {filtered.map((trek) => (
            <Link href={`/treks/${trek.id}`} key={trek.id}>
              <div className={styles.card}>
                <Image
                  src={trek.image}
                  alt={trek.name}
                  fill
                  className={styles.cardImage}
                  sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 20vw"
                />
                <div className={styles.cardOverlay}>
                  <h3 className={styles.trekName}>{trek.name}</h3>
                </div>
                <div className={styles.cardHoverOverlay}>
                  <h3 className={styles.hoverName}>{trek.name}</h3>
                  <div className={styles.hoverDetails}>
                    <div>Altitude: <span>{trek.altitude}</span></div>
                    <div><span>{trek.start}:</span> {trek.duration}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className={styles.noResults}>
              No treks match your filters. Try adjusting your selection.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
