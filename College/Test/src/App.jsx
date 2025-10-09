import React, { useState } from 'react'

const App = () => {
    const [name, setname] = useState('');
    const [email, setemail] = useState();
    const [password, setpassword] = useState('');
    
    return (
        <div className='w-screen h-screen bg-[url(https://images.unsplash.com/photo-1561212001-d400282c6144?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] 
        flex items-center justify-center bg-cover bg-center'>
            <div className='flex h-fit  bg-white/20 backdrop:backdrop-blur-2xl border-white/10 border-2'>
                <div>
                    <form className='flex flex-col gap-y-10 p-5 items-center justify-center'>
                        <h1 className='text-8xl text-white'>Login</h1>
                        <input 
                        type="text" 
                        name="name" 
                        placeholder='Enter your name' 
                        value={name} 
                        onChange={(e)=>{setname(e.target.value)}}
                        className='py-4 px-5 bg-white w-100 rounded-2xl'
                        />
                        <input 
                        type="email" 
                        name="email" 
                        placeholder='Enter your email' 
                        value={email}  
                        onChange={(e)=>{setemail(e.target.value)}}
                        className='py-4 px-5 bg-white w-100 rounded-2xl'
                        />
                        <input 
                        type="password" 
                        name="password" 
                        placeholder='Enter your password' 
                        value={password} 
                        onChange={(e)=>{setpassword(e.target.value)}}
                        className='py-4 px-5 bg-white w-100 rounded-2xl'/>
                        <div>
                            <button className='bg-indigo-300 py-5 px-10 w-fit rounded-2xl' type='submit'>LogIn</button>
                        </div>
                    </form>
                </div>
                <div className='h-full w-fit'>
                    <video autoPlay={true} loop={Infinity} src="../public/70d80dc247819aabfa37b6c0fa9a7a18.mp4" className='h-150'></video>
                </div>
            </div>
        </div>
    )
}

export default App
