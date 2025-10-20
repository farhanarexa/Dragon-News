import React from 'react';
import Marquee from 'react-fast-marquee';

// running news headings are called marquee


const LatestNews = () => {
    return (
        <div className='flex items-center gap-4 bg-[#F3F3F3] px-3 py-2 mt-10'>
            <p className='bg-[#D72050] text-white px-3 py-1'>Latest</p>

            <Marquee pauseOnHover={true} speed={50}>
            <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid eveniet ex est. Placeat corporis aliquid corrupti dolores sed, error earum accusantium nihil id nostrum dolore facere voluptatibus aperiam libero maiores! Ratione quod consequatur itaque deserunt sapiente? Dolor, sint quia nulla praesentium similique nihil earum ad doloremque perspiciatis. Necessitatibus, explicabo suscipit.</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;