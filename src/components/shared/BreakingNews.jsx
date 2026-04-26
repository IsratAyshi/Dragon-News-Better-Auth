import React from 'react';
import Marquee from 'react-fast-marquee';

const brNews = [
    {
        id: 1,
        title: "Global Tech Stocks Surge as AI Investments Hit Record High"
    },
    {
        id: 2,
        title: "Major Earthquake Reported in Pacific Region, Tsunami Warning Issued"
    },
    {
        id: 3,
        title: "International Climate Summit Reaches Historic Carbon Reduction Agreement"
    },
    {
        id: 4,
        title: "New Space Mission Successfully Launches to Explore Deep Space"
    },
    {
        id: 5,
        title: "Cybersecurity Breach Affects Millions of Users Across Multiple Platforms"
    }
];

const BreakingNews = () => {
    return (
        <div className='flex justify-between items-center py-3 px-2 gap-3 bg-gray-200 container mx-auto'>
            <button className='btn bg-[#D72050] text-white'>Latest News</button>

            {/* for moving text use react-fast-marquee */}
            <Marquee pauseOnHover={true} speed={100}>
                {
                    brNews.map(news =>
                        <span key={news.id} className='mr-3'>{news.title} !</span>)
                }
            </Marquee>
        </div>
    );
};

export default BreakingNews;