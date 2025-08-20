import React from 'react'
import { GrMenu } from "react-icons/gr";

function Video({ img, title, channel, view }) {
  return (
    <div className='flex flex-col px-4 py-4'>
        <div>
            <img  className='w-full h-40 rounded-2xl' src={"/img/" + img} />
        </div>
        <div className='flex flex-row justify-between w-full'>
            <div className='py-2'>
                <img className='w-[40px] aspect-square rounded-full bg-blue-300' src={"/img/" + channel} />
            </div>
            <div className='flex flex-col w-[70%] overflow-hidden px-3'>
                <div>
                    {title}
                </div>
                <div>
                    {view}
                </div>
            </div>
            <div className='flex flex-1 items-center justify-end'>
                <GrMenu />
            </div>
        </div>
    </div>
  )
}

export default Video