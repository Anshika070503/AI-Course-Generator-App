"use client";

import { db } from '@/configs/db';
import { Chapters, CourseList } from '@/configs/schema';
import { and, eq } from 'drizzle-orm';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

function CourseStart() {
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedChapterContent, setSelectedChapterContent] = useState(null);
  const [course, setCourse] = useState(null);
  const params = useParams();

  useEffect(() => {
    if (params?.courseId) {
      fetchCourse();
    }
  }, [params?.courseId]);

  const fetchCourse = async () => {
    const result = await db.select().from(CourseList)
      .where(eq(CourseList.courseId, params.courseId));
    const courseData = result[0];
    setCourse(courseData);

    if (courseData?.courseOutput?.Chapters?.length > 0) {
      const firstChapter = courseData.courseOutput.Chapters[0];
      const chapterWithId = { ...firstChapter, chapterId: firstChapter.chapterId || 1 };
      setSelectedChapter(chapterWithId);
      fetchChapterContent(courseData.courseId, chapterWithId.chapterId);
    }
  };

  const fetchChapterContent = async (courseId, chapterId) => {
    if (!courseId || !chapterId) return;
    const result = await db
      .select()
      .from(Chapters)
      .where(and(eq(Chapters.courseId, courseId), eq(Chapters.chapterId, chapterId)));
    if (result.length > 0) {
      setSelectedChapterContent(result[0]);
    } else {
      setSelectedChapterContent(null);
    }
  };

  return (
    <div className="flex">
      {/* Sidebar with chapters */}
     {/* Sidebar with chapters */}
<div className="fixed w-64 hidden md:block h-screen border-r-2 overflow-y-auto">
  <h2 className="font-medium text-lg bg-gray-400 text-primary p-4">
    {course?.courseOutput?.["Course Name"]}
  </h2>

  <div>
    {course?.courseOutput?.Chapters?.map((chapter, index) => {
      const chapterId = chapter.chapterId || index + 1;
      const chapterWithId = { ...chapter, chapterId };

      return (
        <div
          key={index}
          className={`
            cursor-pointer 
            px-4 py-3 my-1 rounded 
            ${selectedChapter?.chapterId === chapterWithId.chapterId 
              ? 'bg-purple-100 font-semibold' 
              : 'hover:bg-purple-50'}
          `}
          onClick={() => {
            setSelectedChapter(chapterWithId);
            fetchChapterContent(course?.courseId, chapterWithId.chapterId);
          }}
        >
          <p>{chapterWithId.Name}</p>
        </div>
      );
    })}
  </div>
</div>


      {/* Main Content */}
      <div className="md:ml-72 p-4">
        {selectedChapter && (
          <>
            <h2 className="text-xl font-bold">{selectedChapter.Name}</h2>
            <p className="my-3">{selectedChapter.About}</p>

            {/* Show video if available */}
            {selectedChapterContent?.videoId ? (
              <iframe
                width="560"
                height="315"
                src={`https://www.youtube.com/embed/${selectedChapterContent.videoId.split(',')[0]}`} // first videoId only
                title="Chapter Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <p>No video available for this chapter.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CourseStart;
