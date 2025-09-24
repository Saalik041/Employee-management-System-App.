import React, { useState } from 'react'

const Login = ({handleLogin}) => {
  console.log(handleLogin)

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')


  const sumbitHandler =(e)=>{
    e.preventDefault()
    handleLogin(email,password)
    /*console.log("Email is",email)
    console.log("Password is",password)*/

  }
  return (
   
    <div className='flex h-screen w-screen items-center justify-center bg-black'> 
      <div className=' h-[45%] border-green-700 border-3 justify-between' >
        <form  onSubmit={(e)=>{
          sumbitHandler(e)
        }}
          className='flex flex-col items-center justify-center gap-20 text-white p-7 '>
          <input 
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }}
          required type='email' placeholder='Enter your email' className='text-3xl  px-2 py-3 border-emerald-500 border-4 rounded-full outline-none'></input>
          <input 
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}
          required type='password' placeholder='Enter Password' className='text-3xl  px-2 py-3 border-emerald-500 border-4 rounded-full outline-none'></input>
          <button className=' text-green-600 font-semibold bg-green-100 cursor-pointer rounded-2xl text-3xl p-3 border-none '>Log in</button>
        </form>
        
      </div>
    
    </div>
  )
}

export default Login
