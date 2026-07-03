"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./CourseThumbnail.module.css";

interface CourseThumbnailProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

// Extra pause after the image actually finishes loading, purely so the
// gray skeleton background stays visible for a beat before the fade-in —
// real image loads (especially from cache) can be too fast to notice.
const EXTRA_REVEAL_DELAY_MS = 800;

// Client Component so we can fade the image in once it finishes loading
// instead of it popping in abruptly. No data fetching happens here —
// only a UI-only onLoad callback — so this doesn't violate the
// server-only data fetching requirement for the course detail page.
export default function CourseThumbnail({
  src,
  alt,
  width,
  height,
  priority,
  className,
}: CourseThumbnailProps) {
  const [loaded, setLoaded] = useState(false);

  const handleLoad = () => {
    setTimeout(() => setLoaded(true), EXTRA_REVEAL_DELAY_MS);
  };

  return (
    <div
      className={[className, styles.wrapper, loaded ? styles.loaded : ""]
        .filter(Boolean)
        .join(" ")}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={[styles.image, loaded ? styles.loaded : ""]
          .filter(Boolean)
          .join(" ")}
        onLoad={handleLoad}
      />
    </div>
  );
}
