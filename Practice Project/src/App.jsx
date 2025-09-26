import React, { useState } from 'react'

const App = () => {
    const [count, setcount] = useState(0);
    const [color, setcolor] = useState('red');
    function Inc(){
                setcount(count + 1)
                if (color === 'red') {
                    setcolor('grey')
                }
                else if(color === 'grey'){
                    setcolor('blue')
                }
                else{
                    setcolor('red')
                }
    }
    function Dec(){
        if (count > 0) {
            setcount(count-1)
        }
        if (color === 'red') {
            setcolor('grey')
        }
        else if(color === 'grey'){
            setcolor('blue')
        }
        else{
            setcolor('red')
        }
    }
    function res(){
        setcount(0)
    }
    return (
        <div className='text-5xl flex items-center justify-center gap-x-5 bg-black flex-col gap-y-7 h-full p-10' style={{backgroundColor: color}}>
            <div className='flex flex-col gap-y-10 items-center justify-center p-10 border-2 border-white rounded-lg'>
                <h1 className='font-bold text-9xl text-white'>{count}</h1>

                <button                 
                className='bg-black text-white p-2 rounded-lg cursor-pointer'
                onClick={Inc}>Increment</button>   

                <button                 
                className='bg-black text-white p-2 rounded-lg cursor-pointer'
                onClick={Dec}>Decrement</button>

                <button                 
                className='bg-black text-white p-2 rounded-lg cursor-pointer'
                onClick={res}>Reset</button>
            </div>
        </div>
    )
}

export default App
