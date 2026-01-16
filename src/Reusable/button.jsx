import React from 'react'
import {useNavigate} from 'react-router-dom';

const button = () => {
  const navigate = useNavigate();
  function NextPage(){
    navigate('/next-page');
  }
  return (
    <div>
      <button type="submit" onclick={NextPage} className='w-full rounded-md bg-purple-600 text-md border-2 text-white font-sans  h-11 sm:w-80 md:w-72 lg:w-72 font-semibold  hover:bg-purple-700 active:bg-purple-800 transition-colors' >Next</button>
    </div>
  )
}

export default button
