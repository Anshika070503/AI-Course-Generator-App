import React from 'react'

function Working() {
  const steps = [
    { step: "1", title: "Tell Us Your Goals", desc: "Share your interests and what you want to achieve." },
    { step: "2", title: "AI Creates Your Course", desc: "Our AI designs a personalized curriculum for you." },
    { step: "3", title: "Start Learning", desc: "Access interactive lessons, quizzes, and track your progress." },
  ]

  return (
    <section className="py-14 bg-white">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-10">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-md transition">
              <div className="text-indigo-600 text-4xl font-bold">{step.step}</div>
              <h3 className="text-xl font-semibold mt-4">{step.title}</h3>
              <p className="mt-3 text-gray-700">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Working
