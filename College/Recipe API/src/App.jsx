import React from 'react'
import {Route, Routes} from 'react-router-dom'
import HomePage from './HomePage'
import LoginPage from './Components/LoginPage'

const App = () => {
  return (
    <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/createAcc' element={<LoginPage/>}/>
    </Routes>
  )
}

export default App
