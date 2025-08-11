'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <div className='flex justify-between p-3 shadow-sm items-center'>
      <Image src="/logo.png" alt="Company Logo" width={140} height={60} />
      <Link href="/dashboard">
        <Button variant="success" size="lg">
          Get Started
        </Button>
      </Link>
    </div>
  )
}

export default Header
