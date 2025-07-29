"use client";

import React, { useEffect, useState, useCallback, useContext } from 'react';
import { useUser } from '@clerk/nextjs';
import { db } from '@/configs/db';
import { Chapters, CourseList } from '@/configs/schema';
import { eq, and } from 'drizzle-orm';
import model from "@/configs/AImodel";
import CourseBasicInfo from './_components/CourseBasicInfo';
import CourseDetail from './_components/CourseDetail';
import ChapterList from './_components/ChapterList';
import ChapterListCard from '@/app/course/[courseId]/start/_components/ChapterListCard';
import { Button } from '@/components/ui/button';
import { UserInputContext } from '@/app/_context/UserInputContext';
import LoadDialog from '../_components/LoadDialog';
import service from '@/configs/service';


export default function CourseLayout({ courseId }) {
  const { user, isLoaded } = useUser();
  const { userCourseInput } = useContext(UserInputContext);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState(null);
  const [startCourse, setStartCourse] = useState(false); // toggle mode
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedChapterContent, setSelectedChapterContent] = useState(null);

  const fetchCourse = useCallback(async () => {
    if (!isLoaded || !user?.primaryEmailAddress?.emailAddress) return;
    try {
      const result = await db
        .select()
        .from(CourseList)
        .where(
          and(
            eq(CourseList.courseId, courseId),
            eq(CourseList.createdBy, user.primaryEmailAddress.emailAddress)
          )
        );
      setCourse(result[0] || null);
    } catch (err) {
      console.error('❌ Error fetching course:', err);
    } finally {
      setLoading(false);
    }
  }, [courseId, isLoaded, user]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  const GetSelectedChapterContent = async (courseId, chapterId) => {
    if (!courseId || !chapterId) return;
    const result = await db.select().from(Chapters)
      .where(and(eq(Chapters.chapterId, chapterId), eq(Chapters.courseId, courseId)));
    if (result.length === 0 || !result[0].videoId) {
      await GenerateChapterContent(courseId, chapterId);
    } else {
      setSelectedChapterContent(result[0]);
    }
  };

  const GenerateChapterContent = async (courseId, chapterId) => {
    const chapter = course?.courseOutput?.Chapters?.find(
      ch => ch.chapterId === chapterId || course?.courseOutput?.Chapters?.indexOf(ch) === chapterId - 1
    );
    if (!chapter) return;
    const prompt = `
Explain the concept in detail on
Topic: ${course?.courseOutput?.["Course Name"]}, Chapter: ${chapter?.Name}.
Give it in JSON array format with fields:
- title
- explanation
- code (wrap in <precode>...</precode>)
`;
    const result = await model.generateContent({
      contents: [{ parts: [{ text: prompt }] }],
    });
    const text = await result.response.text();
    let cleanText = text.trim();
    if (cleanText.startsWith("```")) cleanText = cleanText.replace(/```json|```/g, "").trim();
    const jsonMatch = cleanText.match(/\[.*\]/s);
    if (!jsonMatch) return;
    let parsed;
    try {
      const intermediate = JSON.parse(jsonMatch[0]);
      parsed = typeof intermediate === "string" ? JSON.parse(intermediate) : intermediate;
    } catch (e) {
      console.error("JSON parse failed", e);
      return;
    }
    const chapterContent = parsed[0];
    const query = `${course?.courseOutput?.["Course Name"]} ${chapter?.Name}`;
    const resp = await service.getVideos(query);
    const videoIds = resp?.items?.map((video) => video.id?.videoId || video.id) || [];
    const joinedVideoIds = videoIds.join(',');
    await db.insert(Chapters).values({
      chapterId,
      courseId,
      content: chapterContent,
      videoId: joinedVideoIds,
    }).onConflictDoUpdate({
      target: [Chapters.chapterId, Chapters.courseId],
      set: { content: chapterContent, videoId: joinedVideoIds },
    });
    setSelectedChapterContent({ content: chapterContent, videoId: joinedVideoIds });
  };

  const handleStartCourse = () => {
    if (course?.courseOutput?.Chapters?.length > 0) {
      const firstChapter = course.courseOutput.Chapters[0];
      const chapterWithId = { ...firstChapter, chapterId: firstChapter.chapterId || 1 };
      setSelectedChapter(chapterWithId);
      GetSelectedChapterContent(course.courseId, chapterWithId.chapterId);
    }
    setStartCourse(true);
  };

  if (loading) return <div className="text-center mt-10">⏳ Loading...</div>;
  if (!course) return <div className="text-center mt-10 text-red-600">❌ Course not found.</div>;

  return (
    <div>
      {!startCourse ? (
        <div className="mt-2 px-7 md:px-20 lg:px-44">
          <h2 className="font-bold text-center text-xl">📘 Course Layout</h2>
          <LoadDialog loading={loading} />
          <CourseBasicInfo course={course} refreshData={fetchCourse} />
          <CourseDetail course={course} />
          <ChapterList course={course} refreshData={fetchCourse} />
          <Button onClick={handleStartCourse} className="my-7 w-full">Start Course</Button>
        </div>
      ) : (
        <div className="flex">
          {/* Sidebar */}
          <div className='fixed w-64 hidden md:block h-screen border-r-2 overflow-y-auto'>
            <h2 className='font-medium text-lg bg-gray-400 text-primary p-4'>
              {course?.courseOutput?.["Course Name"]}
            </h2>
            <div>
              {course?.courseOutput?.Chapters?.map((chapter, index) => {
                const chapterWithId = { ...chapter, chapterId: chapter?.chapterId || index + 1 };
                return (
                  <div
                    key={index}
                    className={`cursor-pointer px-2 ${selectedChapter?.Name === chapter?.Name ? 'bg-purple-100' : 'hover:bg-purple-50'}`}
                    onClick={() => {
                      setSelectedChapter(chapterWithId);
                      GetSelectedChapterContent(course?.courseId, chapterWithId.chapterId);
                    }}
                  >
                    <ChapterListCard chapter={chapterWithId} index={index} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Main content */}
          <div className='md:ml-72 p-6 w-full'>
            {selectedChapterContent ? (
              <div>
                <h2 className="text-2xl font-bold mb-4">{selectedChapterContent.content?.title}</h2>
                <p className="mb-4">{selectedChapterContent.content?.explanation}</p>
                {selectedChapterContent.videoId && (
                  <iframe
                    className="w-full h-[400px] rounded-lg"
                    src={`https://www.youtube.com/embed/${selectedChapterContent.videoId.split(',')[0]}`}
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            ) : (
              <p className="text-gray-500">Select a chapter to view content</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
