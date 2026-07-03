import { NextRequest, NextResponse } from "next/server";
import { getCourse } from "@/lib/courses";

// Mock implementation of `GET /courses/:id` referenced in the assignment.
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numericId = Number(id);
  const course = await getCourse(numericId);

  if (!course) {
    return NextResponse.json({ message: "Course not found" }, { status: 404 });
  }

  return NextResponse.json(course);
}
