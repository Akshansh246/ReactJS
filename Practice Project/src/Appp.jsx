import React, { useEffect, useState } from 'react'
import DigiClock from './DigiClock'
import App from './App'

const Appp = () => {
    const [iniValue, setiniValue] = useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos/')
        .then(response => response.json())
        .then((json)=>{
            console.log(json)
            setiniValue(json)
        })
    },[])
    return (
        
        <div className='h-screen text-white p-3'>
            {iniValue.map((a)=>(
                <div className='flex gap-y-5 gap-x-5'>
                    <h2 className='text-4xl'>{a.id}</h2>
                    <p>title{a.title}</p>
                </div>
                
            ))}

        </div>
    )
}

export default Appp
