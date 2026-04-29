"use client";

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const handleLogout = async () => {
    await authClient.signOut();

}

const Navbar = () => {

    const { data: session, isPending } = authClient.useSession();

    const user = session?.user;
    console.log("session user", user);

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

            {
                isPending ?
                    <div><span className="loading loading-spinner loading-lg"></span></div>
                    : user ?
                        <div className='flex gap-3 justify-center items-center'>
                            <h2>Hello, {user?.name}</h2>
                            <Image
                                src={user.image || userAvatar}
                                width={50}
                                height={50}
                                alt="user" />


                            <button
                                onClick={handleLogout}
                                className='btn btn-neutral px-7'>
                                <Link href={"/login"}>Logout</Link>
                            </button>
                        </div> :
                        <button className='btn btn-neutral px-7'>
                            <Link href={"/login"}>Login</Link>
                        </button>
            }
        </div>
    );
};

export default Navbar;