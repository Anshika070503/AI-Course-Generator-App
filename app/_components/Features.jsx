import React from 'react'
import { BookOpen, Brain, BarChart } from 'lucide-react'

function Features() {
  const features = [
    { title: "Personalized Learning", desc: "AI curates content tailored to your goals, interests, and speed.", icon: <Brain className="w-10 h-10 text-indigo-600 mb-3 mx-auto"/> },
    { title: "Interactive Modules", desc: "Engage with quizzes, videos, and exercises to retain better.", icon: <BookOpen className="w-10 h-10 text-indigo-600 mb-3 mx-auto"/> },
    { title: "Track Progress", desc: "Monitor your journey with real-time progress tracking and insights.", icon: <BarChart className="w-10 h-10 text-indigo-600 mb-3 mx-auto"/> }
  ]

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-10">Why Choose Our Platform?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
              {feature.icon}
              <h3 className="text-xl font-semibold text-indigo-600">{feature.title}</h3>
              <p className="mt-3 text-gray-700">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
