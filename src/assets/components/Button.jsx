import React from 'react'

function Button({ icon, label }) {
  return (
    <button className="flex flex-row items-center gap-2 px-4 py-2 rounded-xl text-black w-full hover:bg-gray-400">
      <span className='gap-4'>{icon}</span>
      <span className='gap-4'>{label}</span>
    </button>
  );
}

export default Button