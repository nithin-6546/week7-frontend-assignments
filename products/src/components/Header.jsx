import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import { NavLink } from 'react-router'
function Header() {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    // The form's onSubmit handles both the button click and the Enter key
    const handleSearch = (e) => {
        e.preventDefault(); // Prevents the page from refreshing
        if (searchTerm.trim()) {
            navigate(`/products?search=${searchTerm.toLowerCase()}`);
        }
    }
    

    
  return (
    <div className='flex flex-col sm:flex-row justify-between bg-blue-400 '>
        <img  width="80px" className="rounded-full p-2 bg-blend-multiply bg-blue-400" src="https://tse2.mm.bing.net/th/id/OIP.bfubSz04acWsDAGqhefEmQHaHa?pid=Api&P=0&h=180" alt="logo" />
        <form onSubmit={handleSearch} className="flex bg-white rounded-lg overflow-hidden border-2 border-transparent focus-within:border-black">
                <input 
                    type="text" 
                    placeholder="Search..." 
                    className="p-2 outline-none w-40 sm:w-64 text-black"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button 
                    type="submit" 
                    className="bg-orange-500 text-white px-4 py-2 font-bold hover:bg-orange-600"
                >
                    search
                </button>
            </form>
    <ul className='flex  flex-col sm:flex-row gap-8 p-5 font-bold text-2xl'>
        <li>
            <NavLink className={({isActive})=>isActive ? "text-orange-500 bg-black rounded-2xl p-2" :""} to="">Home</NavLink>
        </li>
        <li>
            <NavLink className={({isActive})=>isActive ? "text-orange-500 bg-black rounded-2xl p-2":""} to="products">Product List</NavLink>
        </li>
        <li>
            <NavLink className={({isActive})=>isActive ? "text-orange-500 bg-black rounded-2xl p-2":""} to="contact">Contact Us</NavLink>
        </li>
    </ul>
    </div>
  )
}

export default Header