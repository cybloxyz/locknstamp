import React from 'react';
import Navbar from '@/assets/components/navbar';
import Boxes from '@/components/bentocard';
import "./need.css"

const World = () => {

    return (
        <div className='bg-[#f5f5f5] h-screen w-full lg:p-12 md:p-6 sm:p-2 p-1'>
            <Navbar />
       
            <Boxes />

            <div className='bg-transparent  flex items-center justify-center'> 
            <button className='bg-[#d9d9d9] w-48 h-16 mt-16 rounded-full border-0 outline-none focus:outline-none bg-transparent hover:scale-110 transition-all duration-200'>
                <h1 className='text-3xl drop-shadow-xl MoonB text-white shad'>Enter the World</h1>
            </button> 
            </div>    
        </div>
    );
};

export default World;