import styles from "./loading.module.css";

export default function CourseDetailLoading() {
  return (
    <main className={styles.container}>
      <div className={`${styles.skeleton} ${styles.thumbnail}`} />
      <div className={`${styles.skeleton} ${styles.title}`} />
      <div className={`${styles.skeleton} ${styles.price}`} />
      <div className={`${styles.skeleton} ${styles.line}`} />
      <div className={`${styles.skeleton} ${styles.line}`} />
      <div className={`${styles.skeleton} ${styles.lineShort}`} />
    </main>
  );
}
