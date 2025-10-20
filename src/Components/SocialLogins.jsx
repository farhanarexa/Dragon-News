import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const SocialLogins = () => {
    return (
        <div>
            <h2 className='text-xl text-[#403F3F] font-semibold mb-5'>Login With</h2>

            <div className='space-y-3'>
                <button className='btn btn-info btn-outline w-full'><FaGoogle size={23} />Login With Google</button>

                <button className='btn btn-default btn-outline w-full'><FaGithub size={25}/> Login With GitHub</button>
            </div>
        </div>
    );
};

export default SocialLogins;