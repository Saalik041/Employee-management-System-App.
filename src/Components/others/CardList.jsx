import React from 'react'

const CardList = () => {
  return (
    <div className='h-[55%] overflow-auto flex items-center text-white gap-20 py-6 transition-all'>
      <div className='flex-shrink-0 h-full w-[300px] bg-red-300 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-red-600 px-3 py-1 rounded-lg text-sm'>High</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Make a Youtube Video</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      <div className='flex-shrink-0 h-full w-[300px] bg-blue-300 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-yellow-400 px-3 py-1 rounded-lg text-sm'>Medium</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Make a Youtube Video</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      <div className='flex-shrink-0 h-full w-[300px] bg-yellow-300 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-green-600 px-3 py-1 rounded-lg text-sm'>Low</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Make a Employee Report</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      <div className='flex-shrink-0 h-full w-[300px] bg-green-300 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-red-600 px-3 py-1 rounded-lg text-sm'>High</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Client calling</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      <div className='flex-shrink-0 h-full w-[300px] bg-blue-400 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-yellow-300 px-3 py-1 rounded-lg text-sm'>Medium</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Make a PPT</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      
      <div className='flex-shrink-0 h-full w-[300px] bg-green-300 rounded-xl p-5'>
        <div className=' flex justify-between text-xl'>
            <h3 className='bg-red-600 px-3 py-1 rounded-lg text-sm'>High</h3>
            <h4 className='text-sm'>20 Feb 2024</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold text-black '>Fill Medical Bills</h2>
        <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam omnis, quae neque recusandae quo mollitia.</p>
      </div>
      
      
    </div>
    
  )
}

export default CardList
