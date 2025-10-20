import { set } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';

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
            <h2>Dragon News Home</h2>
            <p><small>Total News: {catagoryNews.length}</small></p>
        </div>
    );
};

export default CatagoryNews;