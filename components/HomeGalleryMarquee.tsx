import { ResponsiveImage } from "@/components/ResponsiveImage";
import Link from "next/link";
import { SectionTitle } from "@/components/SectionTitle";
import styles from "./home-gallery-marquee.module.css";

const galleryPhotos = [
  "B1.jpg",
  "B2.jpg",
  "B3.jpg",
  "B6.jpg",
  "B7.jpg",
  "B8.jpg",
  "B9.jpg",
  "B10.jpg",
  "B11.jpg",
  "B12.jpg",
  "B13.jpg",
  "B14.jpg",
  "B15.jpg",
  "B16.jpg",
  "B17.jpg",
  "B18.jpg",
  "B19.jpg",
  "bismil.jpeg",
];

const movingPhotos = [...galleryPhotos, ...galleryPhotos];

export function HomeGalleryMarquee() {
  return (
    <section className="section section-dark gallery-preview section-identity-gallery">
      <div className="page-shell">
        <div className="title-row">
          <SectionTitle masked
            eyebrow="IN PICTURES"
            title="The"
            accent="MV Energy"
            description="Stage lights, conversations, competitions and crowds."
          />
          <Link href="/gallery" className="text-link light-link">
            Open gallery →
          </Link>
        </div>
      </div>

      <div
        className={styles.viewport}
        tabIndex={0}
        aria-label="Manfest-Varchasva gallery highlights. Focus or hover to pause the animation."
      >
        <div className={styles.track}>
          {movingPhotos.map((file, index) => (
            <div className={styles.item} key={`${file}-${index}`} aria-hidden={index >= galleryPhotos.length}>
              <ResponsiveImage
                src={`/gallery/${file}`}
                alt={index < galleryPhotos.length ? "Manfest-Varchasva gallery moment" : ""}
                fill
                sizes="(max-width: 700px) 72vw, 360px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
