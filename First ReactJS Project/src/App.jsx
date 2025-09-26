import React from 'react'
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom'; 
import About from './Pages/about';
import Home from './Pages/homepage';

const App = () => {
   return(
       <>
        <Routes>
            <Route path='/about' element={<About/>} />
            <Route path='/' element={<Home/>} />
        </Routes>
       </>
   );
}
export default App;