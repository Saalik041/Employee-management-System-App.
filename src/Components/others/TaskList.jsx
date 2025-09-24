import React from 'react'

const TaskList = () => {
  return (
    <div className='flex justify-between gap-5 py-20 text-white flex-wrap'>
       
        <div className=' rounded-2xl p-9 py-6 w-[20%] bg-blue-400'>
            <h2 className='text-3xl font-semibold'>1</h2>
            <h3 className='text-xl font-medium'>New Task</h3>

        </div>
        <div className=' rounded-2xl p-9 py-6 w-[20%] bg-green-400'>
            <h2 className='text-3xl font-semibold'>5</h2>
            <h3 className='text-xl font-medium'>Completed Task</h3>

        </div>
        <div className=' rounded-2xl p-9 py-6 w-[20%] bg-yellow-400'>
            <h2 className='text-3xl font-semibold'>2</h2>
            <h3 className='text-xl font-medium'>Pending Task</h3>

        </div>
        <div className=' rounded-2xl p-9 py-6 w-[20%] bg-red-400'>
            <h2 className='text-3xl font-semibold'>1</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>

        </div>
        
      
    </div>
  )
}

export default TaskList
