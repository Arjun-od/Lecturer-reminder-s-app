import React from 'react'
import Button from '../Reusable/button'
import {useState} from 'react'


const Role = () => {

  const [selectedRole, setSelectedRole] = useState('')
  {/*functions that changes state to selected role and another that makes sure that role is selected before submission*/}

  const [error, setError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleRoleSelection = (role) =>{
    if(error){
      setError(false)
      setErrorMessage('')
    }
    setSelectedRole(role)
  }
  
  const handleSubmit = (e) =>{
    e.preventDefault()

    if(selectedRole === ''){
       setError(true)
       setErrorMessage('Please select role')
       return;
    }
    else{
      setError(false)
      setErrorMessage('')
    }

    try {
      // submitToDatabase(); // TODO: implement this later
    } catch (error) {
      setErrorMessage('failed to submit role, please try again!')
      setError(true)
    }


    {/*
      GOAL: TO make the role selection act as a form so that any role selected can be:
      1. sent to the DB
      2. User sees change on the interface if desired role is chosen
      3. Error message if no role is chosen
      4. Prevent submission if no role is chosen
      5. Prevent selection of 2 or more roles
        QUESTIONS:
      1. Where and how to apply no 5, 4.
      

      IF role === null, Prevent submission and print msg: "Please Select Role ".
      ELSE submit to DB 
      */}
  }

  return (
    <div className=' flex  bg-gray-200 gap-16 justify-center h-dvh lg:items-center' >

      <form onSubmit={handleSubmit} className='flex flex-col justify-center items-center gap-10 lg:w-1/3 lg:shadow-md lg:border-purple-600 lg:border-2 lg:h-3/4 md:w-1/2 sm:w-4/5'>
        <h2 className='font-bold text-purple-600 text-2xl text-center'>Select Role</h2>
        {error && <p className="text-red-600 text-center italic">{errorMessage}</p>}

       <div className='flex gap-2.5 h-2/4 justify-center items-center'>

          <div 
          onClick={() => handleRoleSelection('Student')}
          onKeyDown={(e)=>{
            if(e.key === 'Enter' || e.key === ' '){
                e.preventDefault()
                handleRoleSelection('Student')
            }
          }}
          tabIndex={0}
          role='button'
          aria-label='Select Student Role'
          className={`
            Student-role size-24 flex flex-col transition-shadow hover:shadow-purple-500 hover:shadow-sm rounded-md bg-white justify-center items-center border-purple-600 border-1 focus:outline-2 focus:outline-purple-600
            ${error ? 'border-red-500' : ''}
            ${selectedRole === 'Student' ? 'border-purple-600 border-2' : 'border-purple-600 border-1 hover:shadow-sm hover:shadow-purple-500'}
            `}
            >

            <i className='fas fa-graduation-cap text-2xl text-purple-600 mb-2'></i>
            <p className='text-sm font-semibold font-sans text-black'>Student</p>
          </div>

          <div 
            onClick={()=> handleRoleSelection('Lecturer')}
            onKeyDown={(e)=>{
            if(e.key === 'Enter' || e.key === ' '){
                e.preventDefault()
                handleRoleSelection('Lecturer')
            }
          }}
          tabIndex={0}
          role='button'
          aria-label='Select Lecturer Role'
            className={`
              Lecturer-role size-24 flex flex-col transition-shadow hover:shadow-purple-500 hover:shadow-sm rounded-md bg-white items-center justify-center border-purple-600 border-1 focus:outline-2 focus:outline-purple-600
              ${error ? 'border-red-500': ''}
              ${selectedRole === 'Lecturer' ? 'border-purple-600 border-2' : 'border-purple-600 border-1 hover:shadow-sm hover:shadow-purple-500'}
            `}>
            <i className='fas fa-chalkboard-user text-2xl text-purple-600 mb-2'></i>
            <p className='text-sm font-semibold font-sans text-black'>Lecturer</p>
          </div>

          <div 
            onClick={()=>handleRoleSelection('HOD')}
            onKeyDown={(e)=>{
            if(e.key === 'Enter' || e.key === ' '){
                e.preventDefault()
                handleRoleSelection('HOD')
            }
          }}
          tabIndex={0}
          role='button'
          aria-label='Select HOD Role'
            className={`
              Hod-role size-24 rounded-md bg-white justify-center  border-purple-600 border-1 flex items-center flex-col transition-shadow hover:shadow-purple-500 hover:shadow-sm focus:outline-2 focus:outline-purple-600
              ${error ? 'border-red-500': ''}
              ${selectedRole === 'HOD' ? 'border-purple-600 border-2' : 'border-purple-600 border-1 hover:shadow-sm hover:shadow-purple-500'}
            `}>
           <i className='fas fa-user-tie text-2xl text-purple-600 mb-2'></i>
           <p className='text-sm font-semibold font-sans text-black'>HOD</p>
          </div>
       </div>

           <div className='w-full justify-center h-auto sm:w-80 lg:w-72 md:w-72'>
             <Button/>
           </div>
     </form>
   </div>

    
  

  )
}

export default Role
