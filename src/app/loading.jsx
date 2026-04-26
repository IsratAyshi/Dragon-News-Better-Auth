import React from 'react';

const LoadingPage = () => {
    return (
        <div className='flex h-[85vh] justify-center items-center flex-col space-y-3 '>
            Global Loading...
            <span className="loading loading-dots loading-xl"></span>
        </div>
    );
};

export default LoadingPage;