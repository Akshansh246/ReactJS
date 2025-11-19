import { createContext, useEffect, useReducer } from "react"

const Context = createContext()

export default Context

const ContextProv = ({children}) => {
    let data = {
        apiData:[],
        cartData:[]
    }
    function reducer(apiData, action){
        if (action.type === 'FETCH_Data') {
            return{
                apiData:action.payload
            }
        }
    }

    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
            .then((res)=>{return res.json()})
            .then((data)=>{
                dispatch({type:'FETCH_Data', payload:data.recipes})
                console.log("hello",data)
            })
    },[])

    let [val, dispatch] = useReducer(reducer, data)
    return(
        <div>
            <Context.Provider>
                {children}
            </Context.Provider>
        </div>
    )
}

export {ContextProv}