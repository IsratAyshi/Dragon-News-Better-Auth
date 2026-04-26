import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import NavLink from './NavLink';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center container mx-auto mt-6'>

            <div></div>

            <ul className='flex gap-3 justify-between items-center text-gray-600'>
                {/* use custom navlink component, to apply active class */}
                <li><NavLink href="/">
                    Home</NavLink></li>
                <li><NavLink href="/about-us">
                    About</NavLink></li>
                <li><NavLink href="/career" className='text-orange-500'>
                    Career</NavLink></li>
            </ul>

            <div className='flex gap-3 justify-center items-center'>
                <Image
                    src={userAvatar}
                    width={50}
                    height={50}
                    alt="user" />

                <button className='btn btn-neutral px-7'>
                    <Link href={"/login"}>Login</Link>
                </button>
            </div>
        </div>
    );
};

export default Navbar;