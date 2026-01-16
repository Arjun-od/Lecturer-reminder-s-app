import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Role from './Pages/Role'
import './App.css'

function App() {
 

  return (
    <>
     <Router>
        <Routes>
            <Route path="/" element={<Role/>}/>
        </Routes>
     </Router>
    </>
  )
}

export default App
