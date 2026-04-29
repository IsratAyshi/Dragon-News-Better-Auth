"use client";
import React from 'react';
import { IoLogoGithub, IoLogoGoogle } from 'react-icons/io';
import Image from 'next/image';
import fbIcon from '@/assets/fb.png';
import twIcon from '@/assets/twitter.png';
import instaIcon from '@/assets/instagram.png';
import swimImg from '@/assets/swimming.png';
import classImg from '@/assets/class.png';
import playgroundImg from '@/assets/playground.png';
import bgImg from '@/assets/bg.png';
import { authClient } from '@/lib/auth-client';


const RightSidebar = () => {

    const handleGoogleSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

        console.log("data", data);
    }
    const handleGithubSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });

        console.log("data", data);
    }

    return (
        <div>
            <h2 className="text-lg font-bold my-3">Login With</h2>
            <div className="flex flex-col gap-2 mb-5">
                <button
                    onClick={handleGoogleSignIn}
                    className='btn btn-outline btn-info'>
                    <IoLogoGoogle className='text-lg' />Login with Google</button>

                <button
                    onClick={handleGithubSignIn}
                    className='btn btn-outline btn-neutral'>
                    <IoLogoGithub className='text-lg' />Login with Github</button>
            </div>

            <h2 className="text-lg font-semibold my-3">Find Us On</h2>
            <div className="flex flex-col mb-5">
                <button className='btn justify-start text-gray-500 gap-3'>
                    <Image
                        src={fbIcon}
                        width={25}
                        height={20}
                        alt="fb"
                        className='bg-gray-200 rounded-full px-2 py-1 overflow-visible' />
                    Facebook
                </button>

                <button className='btn justify-start text-gray-500'>
                    <Image
                        src={twIcon}
                        width={25}
                        height={20}
                        alt="twitter"
                        className='bg-gray-200 rounded-full px-1 py-1.5 overflow-visible' />
                    Twitter
                </button>

                <button className='btn justify-start text-gray-500'>
                    <Image
                        src={instaIcon}
                        width={25}
                        height={20}
                        alt="instagram"
                        className='bg-gray-200 rounded-full px-1.5 py-1.5 overflow-visible' />
                    Instagram
                </button>
            </div>

            <div className='bg-gray-200 p-2 rounded-md mb-5'>
                <h2 className="text-lg font-semibold mt-1 mb-3">Q-Zone</h2>

                <div className="flex flex-col mb-8 items-center justify-center gap-4">
                    <Image
                        src={swimImg}
                        width={300}
                        height={200}
                        alt="q-zone"
                        className='cursor-pointer hover:scale-110'
                    />

                    <Image
                        src={classImg}
                        width={300}
                        height={200}
                        alt="q-zone"
                        className='cursor-pointer hover:scale-110'
                    />

                    <Image
                        src={playgroundImg}
                        width={300}
                        height={200}
                        alt="q-zone"
                        className='cursor-pointer hover:scale-110'
                    />
                </div>
            </div>

            <div>
                <Image
                    src={bgImg}
                    width={500}
                    height={400}
                    alt="bg"
                    className='rounded-md'
                />
            </div>

        </div>
    );
};

export default RightSidebar;