import Link from "next/link";
import { POPULAR_COURSE_IDS } from "@/lib/courses";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Courses</h1>
      <p className={styles.subtitle}>
        Popular courses below are pre-rendered at build time.
      </p>

      <ul className={styles.grid}>
        {POPULAR_COURSE_IDS.map((id) => (
          <li key={id}>
            <Link href={`/courses/${id}`} className={styles.card}>
              Course {id}
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.extra}>
        <p className={styles.subtitle}>Other examples:</p>
        <ul className={styles.linkList}>
          <li>
            {/* prefetch disabled so the loading skeleton is reliably visible
                on click, instead of being silently pre-warmed on page load */}
            <Link href="/courses/25" prefetch={false}>
              /courses/25 — long-tail id, rendered on-demand
            </Link>
          </li>
          <li>
            <Link href="/courses/999" prefetch={false}>
              /courses/999 — id does not exist (not-found page)
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
