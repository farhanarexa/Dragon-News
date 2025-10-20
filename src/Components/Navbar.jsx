import React from 'react';
import { NavLink } from 'react-router';
import userLogo from '../assets/user.png';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center'>
            <div></div>
            <div className='flex gap-5 text-[#706F6F]'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='flex gap-2'>
                <img src={userLogo} alt="" />
                <button className='bg-[#403F3F] text-white px-10 py-2 font-semibold'>Login</button>
            </div>
        </div>
    );
};

export default Navbar;