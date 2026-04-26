import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getNewsDetailsById } from '@/lib/data';
import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoMdArrowRoundBack } from 'react-icons/io';
import star from '@/assets/star.png'


export const generateMetadata = async ({ params }) => {
    const { id } = await params;
    const news = await getNewsDetailsById(id);

    return {
        title: news.title,
        description: news.details,
    }
}

const NewsDetailsPage = async ({ params }) => {

    const { id } = await params;
    console.log('news id: ', id);

    const news = await getNewsDetailsById(id);
    console.log('news: ', news);

    return (
        <div className="container mx-auto">
            <div className="flex gap-1 items-center text-red-600 cursor-pointer">
                <IoMdArrowRoundBack />
                <Link href="/">Back to Home</Link>
            </div>

            <div className="grid grid-cols-12 gap-4 my-10">
                <div className="col-span-9 max-w-5xl">
                    <h2 className="text-lg font-semibold mb-3">Dragon News</h2>

                    <div className="card bg-base-100 shadow-sm">
                        <div className="card-body">

                            <h2 className="card-title text-2xl">{news.title}</h2>

                            {/* Author Info */}
                            <div className="flex justify-between items-center py-3">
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

                                <div className="flex flex-col gap-1 items-center">
                                    <div className='flex gap-1.5 items-center justify-center'>
                                        <Image
                                            src={star}
                                            width={15}
                                            height={15}
                                            alt="news.author?.name"
                                        />
                                        {news.rating?.number}
                                    </div>

                                    <div className='flex gap-1.5 items-center justify-center text-gray-500'>
                                        <FaEye className='text-lg' />
                                        {news.total_view}
                                    </div>
                                </div>

                            </div>


                            <figure>
                                <Image
                                    src={news.image_url}
                                    width={300}
                                    height={200}
                                    className='w-full'
                                    alt={news.title} />
                            </figure>

                            <p className='my-3'>{news.details}</p>

                            <Link
                                href={`/category/${news.category_id}`}>
                                <button className='btn bg-[#D72050] text-white flex gap-1 items-center'>
                                    <IoMdArrowRoundBack />
                                    All news in this category</button>
                            </Link>


                        </div>

                    </div>
                </div>

                <div className="col-span-3 font-bold text-xl">
                    <RightSidebar />
                </div>

            </div>
        </div>
    );
};

export default NewsDetailsPage;