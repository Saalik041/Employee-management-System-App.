import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTAsk from '../others/allTAsk'
const AdminDashboard = () => {
  return (
    <div className='h-screen w-screen bg-black p-5 '>

    <Header />
    <CreateTask/>
    <AllTAsk/>
    
    </div>
    
  )
}

export default AdminDashboard
