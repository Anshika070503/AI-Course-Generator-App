"use server";

import { db } from "@/configs/db";
import { CourseList } from "@/configs/schema";
import { eq } from "drizzle-orm";

export async function deleteCourseAction(id) {
  try {
    const deleted = await db
      .delete(CourseList)
      .where(eq(CourseList.id, id))
      .returning({ id: CourseList.id });

    return deleted.length > 0;
  } catch (error) {
    console.error("Error deleting course:", error);
    return false;
  }
}
