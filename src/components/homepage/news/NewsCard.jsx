import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import star from '@/assets/star.png'
import { FaEye } from 'react-icons/fa';

const NewsCard = ({ news }) => {
    return (
        <div className="card bg-base-100 shadow-sm">
            <div className="card-body">

                {/* Author Info */}
                <div className="flex justify-between items-center bg-base-300 p-3">
                    <div className="flex gap-2 items-center">
                        <Image
                            src={news.author?.img}
                            width={50}
                            height={50}
                            alt="news.author?.name"
                            className='rounded-full' />
                        <div>
                            <p className='font-semibold'>{news.author?.name}</p>
                            <p>{format(new Date(news.author.published_date), "yyyy-MM-dd")}
                                {/* 2017-05-21 */}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3 items-center">
                        <CiBookmark className='text-xl' />
                        <CiShare2 className='text-xl' />
                    </div>
                </div>

                <h2 className="card-title">{news.title}</h2>

                <figure>
                    <Image
                        src={news.image_url}
                        width={300}
                        height={200}
                        className='w-full'
                        alt={news.title} />
                </figure>

                <p className='line-clamp-3'>{news.details}</p>

                <Link
                    href={`/news/${news._id}`}>
                    <span className='text-orange-400 border border-orange-500 rounded-md p-1 cursor-pointer hover:font-semibold'>
                        Read More</span>
                </Link>

                <div className='divider my-1'></div>

                <div className='flex justify-between items-center'>
                    <div className='flex gap-1.5 items-center justify-center'>
                        <Image
                            src={star}
                            width={15}
                            height={15}
                            alt="news.author?.name"
                        />
                        <Image
                            src={star}
                            width={15}
                            height={15}
                            alt="news.author?.name"
                        />
                        <Image
                            src={star}
                            width={15}
                            height={15}
                            alt="news.author?.name"
                        />
                        <Image
                            src={star}
                            width={15}
                            height={15}
                            alt="news.author?.name"
                        />
                        <Image
                            src={star}
                            width={15}
                            height={15}
                            alt="news.author?.name"
                        />
                        {news.rating?.number}
                    </div>

                    <div className='flex gap-2 items-center justify-center text-gray-500'>
                        <FaEye className='text-lg' />
                        {news.total_view}
                    </div>
                </div>


            </div>

        </div>
    );
};

export default NewsCard;