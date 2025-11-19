const Navbar = ({array, onSort}) => {
    async function lunch (searchValue){
        let filteredData = [...array].filter((a)=>{
                return a.mealType[0] === searchValue
        })
        onSort(filteredData)
    }
    function breakfast (searchValue){
        let filteredData = [...array].filter((a)=>{
                return a.mealType[0] === searchValue
        })
        onSort(filteredData)
    }
    function dinner (searchValue){
        let filteredData = [...array].filter((a)=>{
                return a.mealType[0] === searchValue
        })
        onSort(filteredData)
    }
    return (
        <nav className='fixed bg-black/60 backdrop-blur-xl w-full flex items-center text-4xl justify-between p-5 z-10'>
            <h1 className='ml-5 text-5xl' id="head">Zomo Meals</h1>
            <div className="hidden md:block">
                <div className='flex text-2xl gap-x-4 items-center'>
                    <button onClick={()=>lunch('Lunch')} className="cursor-pointer">Lunch</button>
                    <button onClick={()=>dinner('Dinner')} className="cursor-pointer" >Dinner</button>
                    <button onClick={()=>breakfast('Breakfast')} className="cursor-pointer">Breakfast</button>
                    <button className="bg-yellow-500 text-white font-bold py-2 px-3 rounded-lg cursor-pointer">🛒Cart</button>
                    <a href="/createAcc" className='bg-yellow-500 rounded-lg text-white font-bold py-2 px-3'>Order Now</a>
                </div>
            </div>
        </nav>
    )
} 

export default Navbar
