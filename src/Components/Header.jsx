import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center gap-3 mt-10'>
            <img src={logo} alt="" />
            <p className='text-[#706F6F]'>Journalism Without Fear or Favour</p>
            <p className='text-semibold text-[#706F6F]'>
                {format(new Date(), 'EEEE, MMMM mm, yyyy')}
            </p>
        </div>
    );
};

export default Header;