import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-center'>
      <h1 className='text-2xl text-white font-medium'>Hello, <br /> <span className='text-3xl font-semibold'>Saalik 👋</span></h1>
      <button className='text-2xl text-white bg-red-500 px-4 py-1 cursor-pointer hover:bg-white hover:text-black transition-all rounded-2xl'>Log Out</button>
    </div>
  )
}

export default Header
