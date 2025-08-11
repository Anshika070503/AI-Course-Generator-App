import React from 'react'
import "@fontsource/inter"
import "@fontsource/montserrat"

function Hero() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Text */}
        <div className="text-center md:text-left space-y-6">
          <h1 className="text-3xl font-extrabold text-indigo-600 sm:text-5xl leading-tight font-montserrat">
            AI Course Generator
            <br />
            <strong className="font-bold text-black">Custom Learning Paths, <br /> Powered by AI</strong>
          </h1>

          <p className="text-base text-gray-700 sm:text-lg max-w-xl">
            Unlock personalized education with AI-driven course creation. Tailor your learning journey to fit your unique goals and pace.
          </p>

          <div className="flex justify-center md:justify-start gap-4 pt-6">
            <a
              className="inline-block rounded border border-indigo-600 bg-indigo-600 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              href="dashboard"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Right: Animated Blob */}
        <div className="flex justify-center md:justify-end relative">
          <svg
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
            className="w-72 h-72 blobMotion"
          >
            <path
              fill="#6366F1"
              d="M44.8,-52.6C58.6,-40.3,72.1,-28.1,75.5,-12.8C78.8,2.5,71.9,21,61.1,35.8C50.3,50.6,35.7,61.6,18.2,68.1C0.6,74.7,-19.8,76.9,-38.7,69.1C-57.7,61.3,-75.1,43.5,-80.2,22.1C-85.3,0.7,-78.1,-24.5,-63.3,-40.3C-48.5,-56.1,-26.1,-62.5,-5.1,-58.8C15.9,-55,31.7,-41.1,44.8,-52.6Z"
              transform="translate(100 100)"
            />
          </svg>
          <div className="absolute -z-10 top-10 -left-10 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-50 pulseAnim"></div>
        </div>
      </div>

      {/* Inline CSS */}
      <style>{`
        @keyframes blobMotion {
          0% { transform: scale(1) translate(0, 0); }
          33% { transform: scale(1.05) translate(-10px, 10px); }
          66% { transform: scale(0.95) translate(10px, -10px); }
          100% { transform: scale(1) translate(0, 0); }
        }
        .blobMotion {
          animation: blobMotion 8s ease-in-out infinite;
        }
        @keyframes pulseAnim {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .pulseAnim {
          animation: pulseAnim 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default Hero
