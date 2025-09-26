import React, { useState } from 'react'

const App = () => {

    const [firstName, setfirstName] = useState('');
    const [lastName, setlastName] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [confirmPass, setconfirmPass] = useState('');
    const [error, setError] = useState('');

    const submitHandler = (e)=>{
        e.preventDefault();
        console.log(firstName, lastName, email, password, confirmPass);

        if (password.length<8) {
            setError('⚠️ Password length must be minimum 8 characters long!');
            return;
        }

        if (password != confirmPass) {
            setError('⚠️ Passwords does not match!');
            return;
        }
        if (!/[!@#$%^&*()_+]/.test(password)) {
            setError('⚠️ Password should contain special characters!');
            return; 
        }
        if (!/[A-Z]/.test(password)) {
            setError('⚠️ Password should contain capital letters!');
            return;
        }

        setError('');
        setfirstName('') 
        setlastName('');
        setemail('')
        setpassword('')
        setconfirmPass('')
        alert('Form Submitted Successfully');
    }
  return (
    <div className='w-full h-screen flex items-center justify-center'>
        <img className='w-full h-full absolute top-0 left-0 -z-100' src="./public/Images/background.jpg" alt="" />
        <div className='bg-[#1c1a1f92] p-2 rounded flex'>
            <div>
                <img className='w-100 rounded-xl' src="./public/Images/coverimg.jpg" alt="" />
            </div>
            <div>
                <form onSubmit={(e)=>{
                    submitHandler(e)
                }} action="" className='flex flex-col gap-4 p-15 items-start justify-center'>
                    <h1 className='text-5xl text-white'>Create An Account</h1>
                    <p className='text-[#c78a82] mt-3'>Already have an account? <a className='text-blue-400 underline' href="/">Log in</a></p>
                    <div className='flex gap-x-1.5'>
                        <input 
                        className=' bg-[#9c5b5777] px-3 py-2 rounded text-l text-white' 
                        type="text" 
                        placeholder='First name'
                        required
                        value={firstName}
                        onChange={(e)=>{
                            setfirstName(e.target.value);
                        }} 
                        />
                        <input 
                        className=' bg-[#9C5B5777] px-3 py-2 rounded text-l text-white' 
                        type="text" 
                        placeholder='Last name' 
                        required
                        value={lastName}
                        onChange={(e)=>{
                            setlastName(e.target.value);
                        }}
                        />
                    </div>
                    <input 
                    className=' bg-[#9C5B5777] px-3 py-2 rounded text-l text-white w-full' 
                    type="email" 
                    required
                    placeholder='Enter email'
                    value={email}
                    onChange={(e)=>{
                        setemail(e.target.value);
                    }} 
                    />
                    <input 
                    className=' bg-[#9C5B5777] px-3 py-2 rounded text-l text-white w-full' 
                    type="password" 
                    required
                    placeholder='Enter password' 
                    value={password}
                    onChange={(e)=>{
                        setpassword(e.target.value);
                    }}
                    />
                    <input 
                    className=' bg-[#9C5B5777] px-3 py-2 rounded text-l text-white w-full' 
                    type="password" 
                    placeholder='Confirm password' 
                    required
                    value={confirmPass}
                    onChange={(e)=>{
                        setconfirmPass(e.target.value);
                    }}
                    />
                    <div className='flex gap-x-1'>
                        <input className='w-8 bg-[#9C5B5777] ' type="checkbox" required/>
                        <p className='text-[#C78A82]'>I agree to the terms and conditions</p>
                    </div>

                    {error && (
                        <div className='bg-[#1c1a1fce] p-3 text-white text-xl absolute top-5 right-5 rounded-xl'>{error}</div>
                    )}
                    <button  type="submit" className='text-white bg bg-[#43313077] rounded px-10 py-2 text-xl hover:bg-[#C78A82] mt-7'>Submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default App
