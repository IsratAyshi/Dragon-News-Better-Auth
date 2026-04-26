'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';


const NavLink = ({ href, className, children }) => {

    const pathName = usePathname();
    // console.log("pathname", pathName);

    const isActive = (pathName === href); // check if the current path is the same as the href, true or false


    return (
        <Link href={href}
            className={`${isActive ? "border-b-2 border-red-700" : ""} ${className}`}>
            {children}
        </Link>
    );
};

export default NavLink;