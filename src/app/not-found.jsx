import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='h-[80vh] flex justify-center items-center flex-col space-y-3'>
            <h2 className='text-5xl font-bold'>404</h2>
            <p className='text-2xl text-purple-500 font-bold'>Page Not Found</p>

            <Link href="/"><button className='btn btn-primary'>Back to Home</button></Link>
        </div>
    );
};

export default NotFound;