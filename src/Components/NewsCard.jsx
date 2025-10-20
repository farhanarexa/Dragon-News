import React from 'react';
import { CiShare2 } from 'react-icons/ci';
import { FaRegBookmark } from 'react-icons/fa';
import { IoEye } from 'react-icons/io5';

const NewsCard = ({ news }) => {
    return (
        <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm">
            <div className="flex items-center p-2 bg-gray-100 justify-between">
                <div className="flex items-center">
                    <img
                        src={news.author.img}
                        alt={news.author.name}
                        className="w-8 h-8 rounded-full mr-2"
                    />
                    <div>
                        <p className="text-sm font-semibold">{news.author.name}</p>
                        <p className="text-xs text-gray-500">{new Date(news.author.published_date).toLocaleDateString()}</p>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <FaRegBookmark size={22} />
                    <CiShare2 size={22} />
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold mb-2">{news.title}</h3>
            </div>
            <img
                src={news.thumbnail_url}
                alt={news.title}
                className="w-full px-5 h-48 object-cover"
            />
            <div className="p-4">
                <p className="text-sm text-gray-600 mb-2">{news.tags.join(', ')}</p>
                <p className="text-sm text-gray-600">{news.details.substring(0, 100)}...</p>
                <a href="#" className="text-blue-500 text-sm">Read More</a>
            </div>
            <div className="flex items-center p-2 bg-gray-100 justify-between">
                <div className="flex">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.round(news.rating.number) ? 'text-amber-500' : 'text-gray-300'}>★</span>
                    ))}
                    <p className="text-sm text-gray-600 ml-2">{news.rating.number}</p>
                </div>
                <span className="text-gray-500 flex items-center gap-2"><IoEye size={22} /> {news.total_view}</span>
            </div>
        </div>
    );
};

export default NewsCard;