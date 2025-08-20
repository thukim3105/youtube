import React from 'react'
import { GrMenu } from "react-icons/gr";
import { CiBellOn } from "react-icons/ci";
import { IoAdd } from "react-icons/io5";
import { FaKeyboard } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaMicrophone } from "react-icons/fa";

function Header() {
  return (
    <div className="w-full h-[70px] flex flex-row justify-between items-top gap-10">
        <div className="flex flex-row gap-4 px-4 py-4 w-[15%]">
            <div className='px-4'>
                <GrMenu size={24} />
            </div>
            <div>
                <img className='h-2/3' src="img/logo.png" alt="Logo" />
            </div>
        </div>

        <div className="flex flex-col w-[60%] justify-center items-center gap-4">
            <div className='flex flex-row gap-4 w-[80%] h-2/3 items-center'>
                <div className='flex flex-row border rounded-3xl gap-4 h-full px-4 justify-center items-center mx-auto flex-1'>
                    <input className='flex-1 h-full border-none outline-none' type="text" placeholder="Tim kiem" />
                    <FaKeyboard className="border-r-1 border-black-300 pr-2" size={30}/>
                    <FaSearch size={24}/>
                </div>
                <div className='flex flex-row justify-left items-center'>
                    <FaMicrophone size={24} />
                </div>
            </div>
            
        </div>

        <div className="flex flex-roww-[16%]  px-4 py-2 gap-2">
            <button className='flex flex-row h-3/4 rounded-3xl px-4 w-fit items-center bg-gray-200'>
                <div className='px-1 flex'>
                    <IoAdd />
                </div>
                <div>
                    Tao
                </div>
            </button>
            <div className='rounded-full h-3/4 flex flex-row px-4 w-fit items-center bg-gray-200'>
                <CiBellOn size={24} />
            </div>
            <div className='flex flex-row h-3/4 rounded-full px-4 w-fit items-center bg-gray-200'>
                Toi
            </div>
        </div>
    </div>
  )
}

export default Header