import { boolean, integer, json, pgTable, serial, text, varchar, unique } from "drizzle-orm/pg-core";

export const CourseList = pgTable('courselist', {
  id: serial('id').primaryKey(),
  courseId: varchar('courseId').notNull(),
  name: varchar('name').notNull(),
  category: varchar('category').notNull(),
  level: varchar('level').notNull(),
  includeVideo: varchar('includeVideo').notNull().default('Yes'),
  courseOutput: json('courseOutput').notNull(),
  createdBy: varchar('createdBy').notNull(),
  userName: varchar('userName'),
  userProfileImage: varchar('userProfileImage'),
  courseBanner: varchar('courseBanner').default('/placeholder.png'),
  publish: boolean('publish').default(false),
  isDeleted: boolean("isDeleted").notNull().default(false),
});

export const Chapters = pgTable("chapters", {
  id: serial("id").primaryKey(),
  chapterId: integer("chapterId").notNull(),
  courseId: varchar("courseId").notNull(),
  content: json("content"),
  videoId: text("videoId"),
}, (table) => ({
  uniqueChapter: unique().on(table.chapterId, table.courseId),
}));
