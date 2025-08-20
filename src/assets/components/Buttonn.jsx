import React from 'react'

function Buttonn({ text }) {
  return (
    <div className="p-2 bg-gray-200 rounded-2xl h-3/4 flex justify-center items-center gap-4 mt-2">
        {text}
    </div>
  )
}

export default Buttonn