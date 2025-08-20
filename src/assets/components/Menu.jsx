import React from 'react'
import Button from './Button'
import { MdMenu } from 'react-icons/md';
import { IoMdHome } from "react-icons/io";
import { IoIosPlay } from "react-icons/io";
import { IoIosPlayCircle } from "react-icons/io";
import { GrPlayFill } from "react-icons/gr";

function Menu() {
  return (
    <div className="flex-[25%] bg-black-500 p-2 gap-4 h-[90vh] overflow-y-auto">
        <div className='border-b-1 border-gray-400 p-1'>
        <Button icon={<IoMdHome />} label={"Home"} />
        <Button icon={<IoIosPlay />} label={"Short"} />
        <Button icon={<IoIosPlayCircle />} label={"Kenh Dang Ky"} />
        <Button icon={<GrPlayFill />} label={"Youtube Music"} />
      </div>
      <div className='border-b-1 border-gray-400 p-1'>
        <Button icon={"You"} label={">"}/>
        <Button icon={<MdMenu />} label={"Menu Item 1"} />
        <Button icon={<IoMdHome />} label={"Home"} />
        <Button icon={<IoIosPlay />} label={"Short"} />
        <Button icon={<IoIosPlayCircle />} label={"Kenh Dang Ky"} />
        <Button icon={<GrPlayFill />} label={"Youtube Music"} />
      </div>
        <div className='border-b-1 border-gray-400 p-1'>
            <div className='m-2 font-bold'>
                Kenh dang ky
            </div>
        <Button icon={<MdMenu />} label={"Menu Item 1"} />
        <Button icon={<IoMdHome />} label={"Home"} />
        <Button icon={<IoIosPlay />} label={"Short"} />
        <Button icon={<IoIosPlayCircle />} label={"Kenh Dang Ky"} />
        <Button icon={<GrPlayFill />} label={"Youtube Music"} />
      </div>
      <div className='border-b-1 border-gray-400 p-1'>
        <div className='m-2 font-bold'>
                Kham pha
            </div>
        <Button icon={<MdMenu />} label={"Menu Item 1"} />
        <Button icon={<IoMdHome />} label={"Home"} />
        <Button icon={<IoIosPlay />} label={"Short"} />
        <Button icon={<IoIosPlayCircle />} label={"Kenh Dang Ky"} />
        <Button icon={<GrPlayFill />} label={"Youtube Music"} />
      </div>
      <div className='border-b-1 border-gray-400 p-1'>
        <div className='m-2 font-bold w-full'>
                Dich vu khac cua Youtube
            </div>
        <Button icon={<MdMenu />} label={"Menu Item 1"} />
        <Button icon={<IoMdHome />} label={"Home"} />
        <Button icon={<IoIosPlay />} label={"Short"} />
        <Button icon={<IoIosPlayCircle />} label={"Kenh Dang Ky"} />
        <Button icon={<GrPlayFill />} label={"Youtube Music"} />
      </div>
      <div className='p-1'>
        <Button icon={<IoMdHome />} label={"Cai dat"} />
        <Button icon={<IoIosPlay />} label={"Nhat ky bao cao"} />
        <Button icon={<IoIosPlayCircle />} label={"Tro giup"} />
        <Button icon={<GrPlayFill />} label={"Gui y kien phan hoi"} />
      </div>
    </div>
  );
}

export default Menu