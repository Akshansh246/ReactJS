import React, { useState } from 'react'

const DigiClock = () => { 
    let [time, setTime] = useState(new Date().toLocaleTimeString());
    let intv = setInterval(()=>{
        setTime(new Date().toLocaleTimeString())
    },1000)
    function clear(){
        clearInterval(intv)
    }
    return (
        <div className='text-white text-9xl flex items-center justify-center h-full flex-col'>
            <h1>{time}</h1>
            <button onClick={clear}>Stop</button>
        </div>
    )
}

export default DigiClock
