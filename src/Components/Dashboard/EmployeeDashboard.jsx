import React from 'react'
import Header from '../others/Header'
import TaskList from '../others/TaskList'
import CardList from '../others/CardList'
 

const EmployeeDashboard = () => {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        
        <Header />
        <TaskList />
        <CardList />
        
       
    </div>
  )
}

export default EmployeeDashboard
