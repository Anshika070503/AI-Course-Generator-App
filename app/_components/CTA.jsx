'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

function CTA() {
  return (
    <section className="bg-indigo-600 text-white py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Build Your Learning Path?</h2>
        <p className="mb-6 text-lg">Start today and unlock the full potential of AI-driven personalized education.</p>
        <Link href="/dashboard">
          <Button className="bg-white text-indigo-600 hover:bg-gray-200 px-8 py-3 rounded-lg text-lg font-medium">
            Get Started Now
          </Button>
        </Link>
      </div>
    </section>
  )
}

export default CTA
