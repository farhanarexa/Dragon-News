import React, { use } from 'react';
import { NavLink } from 'react-router';

const catagoryPromise = fetch('/public/categories.json').then(res => res.json());

const Catagories = () => {
    const catagories = use(catagoryPromise);
    return (
        <div>
            <h2 className='text-xl text-[#403F3F] font-semibold mb-5'>All Catagories</h2>
            <div className='grid grid-cols-1 gap-2 ml-10'>
                {
                    catagories.map(catagory => <NavLink className={"btn text-[#9F9F9F] font-semibold mb-1 bg-white border-0 shadow-md hover:bg-[#E7E7E7] hover:text-black "}
                        to={`/catagory/${catagory.id}`} 
                        key={catagory.id}>{catagory.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default Catagories;