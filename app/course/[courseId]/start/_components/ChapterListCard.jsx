import React from 'react'
import { HiOutlineClock } from 'react-icons/hi2'

function ChapterListCard({chapter,index}) {
  return (
    <div className='grid grid-cols-5 p-4 items-center border-b-2'>
        <div>
            <h2 className='p-1 bg-primary w-8 h-8 text-white text-center rounded-full'>{index+1}</h2>
        </div>
        <div className='col-span-4'>
            <h2 className='font-medium text-primary'>
                {chapter?.Name || "Untitled Chapter"}
            </h2>
            <h2 className='flex items-center gap-2 text-sm text-primary'>
                <HiOutlineClock/>
                {chapter?.Duration || "00:00"}
            </h2>
        </div>
    </div>
  )
}

export default ChapterListCard
