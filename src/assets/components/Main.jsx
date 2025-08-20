import React from 'react'
import Video from './Video'
import Buttonn from './Buttonn'

function Main() {
  return (
    <div className='flex flex-col'>
        <div className='flex flex-row gap-4 justify-start w-full px-10 mb-4'>
            <Buttonn text={"Tat ca"} />
            <Buttonn text={"Am nhac"} />
            <Buttonn text={"Danh sach ket hop"} />
            <Buttonn text={"Tro choi"} />
            <Buttonn text={"Tin tuc"} />
            <Buttonn text={"Truc tiep"} />
            <Buttonn text={"Hoat anh"} />
            <Buttonn text={"Moi tai len gan day"} />
            <Buttonn text={"Da xem"} />
            <Buttonn text={"De xuat moi"} />
        </div>
        <div className='grid grid-cols-3 h-[80vh] overflow-y-auto ml-10'>
            <Video img={"1.png"} title={"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"6.jpg"} title={"XXX"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"3.jpg"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"4.jpg"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"5.jpg"} title={"abcdcvekuslnfevsmeifiilfmivnsodesgsbrfdbsa"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"xxx.png"} title={"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhHHHHHHHHHHHHHHHHHHHH"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"1.png"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"xxx.png"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"6.jpg"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"abc.png"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"Name.png"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
            <Video img={"huhu.png"} title={"Hello World"} channel={"Name.png"} view={"1M views"}/>
        </div>
    </div>
  )
}

export default Main