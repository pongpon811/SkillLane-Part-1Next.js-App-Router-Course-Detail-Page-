import Link from "next/link";
import styles from "./not-found.module.css";

export default function CourseNotFound() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.message}>This course could not be found.</p>
      <Link href="/" className={styles.link}>
        Back to home
      </Link>
    </main>
  );
}
