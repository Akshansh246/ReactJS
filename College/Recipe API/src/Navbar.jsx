import React from 'react'

const Navbar = () => {
  return (
    <nav className='fixed bg-black/70 w-full flex items-center text-4xl justify-between p-5'>
        <h1 className='font-bold ml-5'>Zomato</h1>
        <div className='flex text-2xl gap-x-4 items-center'>
            <a href="">Lunch</a>
            <a href="">Dinner</a>
            <a href="">Breakfast</a>
            <a href="" className='bg-yellow-500 rounded-lg text-white font-bold py-2 px-3'>Order Now</a>
        </div>
    </nav>
  )
} 

export default Navbar
