import React from 'react';
import logo from '@/assets/logo.png';
import Image from 'next/image';
import { format } from 'date-fns';
// @/ means src folder

const Header = () => {
    return (
        <div className="text-center py-8 space-y-2">
            <Image
                src={logo}
                width={300}
                height={200}
                alt="logo"
                className='mx-auto' />

            <p>Journalism Without Fear or Favour</p>
            <p>
                {/* use date-fns for date structures */}
                {format(new Date(), "EEEE, MMMM dd, yyyy ")
                    // 2014-02-11
                }

            </p>
        </div>
    );
};

export default Header;