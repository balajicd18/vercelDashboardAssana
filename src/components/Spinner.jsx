import React from 'react'
import { FaHeartbeat } from "react-icons/fa";

const Spinner = () => {
  return (
    <div className='w-screen h-screen fixed top-0 left-0 flex justify-center items-center bg-[white]'>
        <div className='flex flex-col justify-center items-center'>
            <h1 className='text-7xl text-[red] font-bold heart'><FaHeartbeat /></h1>
            <h1 className='font-bold text-xl mt-4'>Gathering latest patient updates...</h1>
        </div>
    </div>
  )
}

export default Spinner