import React, { useEffect, useState } from 'react'
import Navbar from './Navbar';

const App = () => {
    const [apiData, setapiData] = useState([]);
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
            .then((res)=>{return res.json()})
            .then((data)=>{
                console.log(data)
                setapiData(data.recipes)
            })
    },[])
    function delette(index){
        console.log(index)
        let newArr = apiData.filter((a,b)=>{
            return b !== index
        })
        setapiData(newArr)
    }
    function Ascend(){
        let Data1 = [...apiData].sort((a,b)=>{
            return a.rating - b.rating
        })
        setapiData(Data1)
    }
    function Descend(){
        let Data2 = [...apiData].sort((a,b)=>{
            return b.rating - a.rating
        })
        setapiData(Data2)
    }
    function handleSortedArray(sortedArr){
        setapiData(sortedArr)
    }
    return (
        <div>
            <Navbar array={apiData} onSort={handleSortedArray}/>
            <button className='bg-yellow-500 rounded-full absolute top-25 right-5 text-6xl font-bold px-5 py-1 cursor-pointer'
            onClick={Ascend}
            >↑</button> 
            <button className='bg-yellow-500 rounded-full absolute top-25 right-25 text-6xl font-bold px-5 py-1 cursor-pointer'
            onClick={Descend}
            >↓</button>
            <div className='w-full flex-wrap pt-20'>
                {apiData.map((a, index)=>(
                    <div className='text-black inline-block m-3 bg-white rounded-2xl p-5' >
                        <img src={a.image} className='w-100 rounded-xl'/>
                        <div className='flex items-center gap-x-2 mt-5'>
                            <p className='text-2xl'>{a.id}.</p>
                            <p className='text-2xl '>{a.name}</p>
                        </div>
                        <div className='mt-10 flex justify-between'>
                            <div className='flex gap-x-3'>
                                <button className='text-2xl text-white bg-yellow-500 py-2 px-5 rounded-lg cursor-pointer' 
                                >Add</button>
                                <button className='text-2xl text-white bg-yellow-500 py-2 px-5 rounded-lg cursor-pointer' 
                                onClick={()=>{delette(index)}}
                                >Delete</button>
                            </div>
                            <p className='font-bold'>Rating <br /> <span className='text-3xl text-yellow-500'>{a.rating}</span> </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App
 