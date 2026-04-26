import Link from 'next/link';
import React from 'react';

const LeftSidebar = ({ categories, activeId }) => {



    return (
        <div>
            <h2 className="text-lg font-bold my-3">All Categories</h2>

            <ul className="flex flex-col gap-3">
                {
                    categories.news_category.map(category => {
                        return <li
                            key={category.category_id}
                            className={`
                                ${activeId === category.category_id ?
                                    "bg-red-100 text-red-700"
                                    : "bg-slate-100 hover:bg-slate-200 text-gray-500 hover:text-black "}
                                cursor-pointer rounded-md  font-semibold text-center
                            `}
                        >
                            <Link
                                href={`/category/${category.category_id}`}
                                className='block p-2'
                            >{category.category_name}</Link>
                            {/* Link is a inline component element, so if not made a block element, it will only work when clicked on the <a>text</a> exactly, not the whole element */}
                        </li>
                    })
                }
            </ul>
        </div>
    );
};

export default LeftSidebar;