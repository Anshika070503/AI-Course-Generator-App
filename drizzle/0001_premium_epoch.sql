CREATE TABLE "chapters" (
	"id" serial PRIMARY KEY NOT NULL,
	"chapterId" integer NOT NULL,
	"courseId" varchar NOT NULL,
	"content" json,
	"videoId" text,
	CONSTRAINT "chapters_chapterId_courseId_unique" UNIQUE("chapterId","courseId")
);
--> statement-breakpoint
ALTER TABLE "courselist" ADD COLUMN "courseBanner" varchar DEFAULT '/placeholder.png';--> statement-breakpoint
ALTER TABLE "courselist" ADD COLUMN "publish" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "courselist" ADD COLUMN "isDeleted" boolean DEFAULT false NOT NULL;