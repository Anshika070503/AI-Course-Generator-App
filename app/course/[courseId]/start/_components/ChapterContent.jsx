"use client";
import React from 'react';

function ChapterContent({ chapter, content }) {
  console.log("🟨 Component mounted");
  console.log("chapter prop:", chapter);
  console.log("content prop:", content);

  if (!chapter) return <div className="p-4 text-gray-500">⚠️ No chapter selected.</div>;
  if (!content) return <div className="p-4 text-gray-500">📭 No content available for this chapter.</div>;

  const videoId = content?.videoId?.split(',')[0] || "dQw4w9WgXcQ";  // ✅ use content instead of selectedChapterContent
  console.log("🎬 Extracted videoId:", videoId);

  return (
    <div className="p-6 space-y-4 max-w-3xl">
      <h2 className="text-2xl font-semibold text-purple-700">{chapter.Name}</h2>
      <p className="text-gray-600">{chapter.About}</p>

      {videoId ? (
        <div className="mt-4">
          <iframe
            width="100%"
            height="360"
            src={`https://www.youtube.com/embed/${videoId}`}
            title="Chapter Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-xl shadow-md"
          />
        </div>
      ) : (
        <p className="text-sm text-red-500">❌ No video available for this chapter.</p>
      )}
    </div>
  );
}

export default ChapterContent;
