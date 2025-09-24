import React, { use, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import Header from './Components/others/Header'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { setLocalstorage } from './utils/localstorage'


const App = () => {

  const [user , setUser] = useState(null)

  const handleLogin =(email,password)=>{
   if(email == 'admin@me.com' && password=='123'){
    setUser('admin')
    console.log(user)
    
   }
   else if(email == 'user@me.com' && password=='123'){
    setUser('employee')
    console.log(user)
    
   }
   else{
    alert("Invalid Credentials")
   }
  }



/** useEffect react HOOK used for side effects which interacts outside world. functionality and its used for Data Fetching  */
 /**  useEffect(()=>{
    setLocalstorage()
  })
*/

  return (
    <>
     
   
    {!user ? <Login handleLogin={handleLogin}/>: ''}
    {user == 'admin' ? <AdminDashboard/> : <EmployeeDashboard/>}
     
    
    </>
  )
}

export default App
