import { Course } from "@/types/course";

// Simulated "popular" courses (ids 1-10) — these get pre-rendered at build
// time via generateStaticParams(). Ids beyond this range still resolve
// (long-tail courses) but are rendered on-demand and then cached (ISR).
export const POPULAR_COURSE_IDS = Array.from({ length: 10 }, (_, i) => i + 1);

// Upper bound of the mock catalog. Anything outside [1, MAX_COURSE_ID]
// is treated as "does not exist" so we can exercise the not-found path.
export const MAX_COURSE_ID = 50;

const INSTRUCTOR_POOL_SIZE = 5;

function buildCourse(id: number): Course {
  return {
    id,
    title: `Course ${id}: Mastering Next.js App Router`,
    description:
      `This is a mock description for course #${id}. ` +
      `Learn server components, streaming, caching, and SEO best practices ` +
      `while building production-ready Next.js applications.`,
    instructorId: (id % INSTRUCTOR_POOL_SIZE) + 1,
    price: 990 + (id % 5) * 300,
  };
}

// Simulates `GET /courses/:id` against a database. Kept async to mirror
// a real data layer, but with no artificial delay — text content should
// appear as soon as it's ready. The thumbnail image is a separate,
// genuinely async network fetch (to picsum.photos) with its own loading
// state, handled independently in CourseThumbnail.
// Returns null when the course does not exist (id out of range or invalid).
export async function getCourse(id: number): Promise<Course | null> {
  if (!Number.isInteger(id) || id < 1 || id > MAX_COURSE_ID) {
    return null;
  }
  return buildCourse(id);
}
