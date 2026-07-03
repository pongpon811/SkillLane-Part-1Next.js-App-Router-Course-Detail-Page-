import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseThumbnail from "@/components/CourseThumbnail";
import { getCourse, POPULAR_COURSE_IDS } from "@/lib/courses";
import styles from "./page.module.css";

// Course detail data changes infrequently but must serve heavy traffic.
// ISR regenerates the cached page at most once per hour in the background,
// so requests are served instantly from cache instead of blocking on SSR
// (unlike the old getServerSideProps, which re-fetched on every request).
export const revalidate = 3600;

// Popular courses (ids 1-10) are known ahead of time, so they are
// pre-rendered at build time for the fastest possible first response.
export function generateStaticParams() {
  return POPULAR_COURSE_IDS.map((id) => ({ id: String(id) }));
}

// Ids outside the pre-rendered set (long-tail courses) are still rendered
// on-demand on first request and then cached, instead of 404-ing outright.
export const dynamicParams = true;

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

function buildThumbnailUrl(id: number) {
  return `https://picsum.photos/seed/${id}/800/450`;
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(Number(id));

  if (!course) {
    return {
      title: "Course not found",
      description: "The course you are looking for does not exist.",
    };
  }

  const imageUrl = buildThumbnailUrl(course.id);

  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 450,
        },
      ],
    },
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { id } = await params;
  const course = await getCourse(Number(id));

  if (!course) {
    notFound();
  }

  const imageUrl = buildThumbnailUrl(course.id);

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.backLink}>
        ← Back to courses
      </Link>

      <CourseThumbnail
        src={imageUrl}
        alt={`Thumbnail for ${course.title}`}
        width={800}
        height={450}
        priority
        className={styles.thumbnail}
      />

      <h1 className={styles.title}>{course.title}</h1>
      <p className={styles.price}>฿{course.price.toLocaleString()}</p>
      <p className={styles.description}>{course.description}</p>

      <div className={styles.meta}>
        <span className={styles.badge}>Course ID: {course.id}</span>
        <span className={styles.badge}>Instructor ID: {course.instructorId}</span>
      </div>
    </main>
  );
}
