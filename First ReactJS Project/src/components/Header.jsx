import React from 'react'
import { Link } from 'react-router-dom';

const Header = () => {
    return(
        <div className='bg-amber-300 p-10 flex justify-between text-3xl text-amber-950'>
            <h1>Akshansh Saraf</h1>  
            <div className='flex gap-10'>
                <Link to={'/'}>Home</Link>
                <Link to={'/about'}>About</Link>
            </div> 
        </div>
    );
}
export default Header;