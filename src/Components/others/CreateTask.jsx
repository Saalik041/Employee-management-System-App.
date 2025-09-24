import React from 'react'

const CreateTask = () => {
  return (
  
    <div className='text-slate-700 px-[10px] pt-2 mt-7 rounded '>
        <form className='flex  justify-center flex-col  bg-[#1C1C1C] text-white rounded-2xl h-1/2'>

        
        <h3>Task Title</h3>
        <div className='border-1  rounded-xl p-1 mb-2 w-1/2'>
        <input  type='text' placeholder='Enter your Task.. '></input> </div>


        



        <h3>Date</h3>
        <div className='border-1  rounded-xl p-1 mb-2 w-1/2'>
        <input type="date"/></div>

        <h3>Assign To</h3>
        <div className='border-1  rounded-xl p-1 mb-2 w-1/2'>
        <input type='text' placeholder='name...'></input></div>

        <h3>Category</h3>
        <div className='border-1  rounded-xl p-1 mb-2 w-1/2'>
        <input type="text" placeholder='Design,Development,etc...'/></div>

        

        <div className='w-2/5 flex flex-col items-start mt-2'>
        <div className='border-1  rounded-xl p-1  mb-2 w-1/2'><h3>Description</h3>
        <textarea  name="" id="" cols="10" rows="10" className='w-full h-full'></textarea></div>
        <div className='pt-3 text-5xll mb-2 w-1/2'>
        <button className='pt- text-green-600 font-semibold bg-green-200 cursor-pointer rounded-2xl text-2xl p-2  border-none hover:bg-black hover:text-white'>Create Task</button>
        </div>
        </div>
        </form>
        
    </div>
    
  )
}

export default CreateTask
