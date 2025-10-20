import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../Components/NewsCard';

const CatagoryNews = () => {
    const { id } = useParams();
    const data = useLoaderData();

    const [catagoryNews, setCatagoryNews] = useState([]);

    // console.log(id, data);
    useEffect(() => {
        if (id == "0") {
            setCatagoryNews(data);
            return
        }
        else if (id == "1") {
            const filteredNews = data.filter(news => news.others.is_today_pick == true);
            setCatagoryNews(filteredNews);
        }
        else {
            const filteredNews = data.filter(news => news.category_id == id);

            setCatagoryNews(filteredNews);
        }


    }, [id, data])

    return (
        <div>
            <h2 className='text-xl text-[#403F3F] font-semibold mb-5'>Dragon News Home</h2>
            <div className='grid grid-cols-1 gap-5'>
                {
                    catagoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>
        </div>
    );
};

export default CatagoryNews;