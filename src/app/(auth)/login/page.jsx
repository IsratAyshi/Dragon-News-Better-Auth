"use client";
import { authClient } from '@/lib/auth-client';
import { email } from 'better-auth';
import Link from 'next/link';
import React, { use, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {

    // use of react hook form
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm();

    const handleLoginFunc = async (data) => {
        console.log(data); //react hook use koray ar preventdefault use korte hoynai

        // const { email, password } = data;
        // console.log(email, password);


        const { data: res, error } = await authClient.signIn.email({
            email: data.email,
            password: data.password,
            rememberMe: true,
            callbackURL: "/"

        });

        if (error) {
            alert(error.message);
        }
        if (res) {
            alert("Login successful");
        }
    }
    // console.log(errors, "Errors");
    // console.log(watch("email"));
    // console.log(watch("password"));

    // ---- basic way of form handling ----
    // const handleLoginFunc = (e) => {
    //     e.preventDefault();

    //     const email = e.target.email.value;
    //     const password = e.target.password.value;
    //     console.log(email, password);
    // }


    // ---- state management for password eye toggle ----
    const [showEye, setShowEye] = useState(false);

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-20 rounded-xl bg-white'>
                <h2 className='font-bold text-2xl text-center'>Login Your Account</h2>

                <div className='divider mt-5 mb-1'></div>

                {/* <form onSubmit={handleLoginFunc}> */}
                <form onSubmit={handleSubmit(handleLoginFunc)}>
                    <fieldset className="fieldset rounded-box w-sm p-4">

                        <div>
                            <legend className="fieldset-legend ">Email Address</legend>
                            {/* <label className="label">Email Address</label> */}
                            <input
                                {...register('email', { required: "Email field is required" })}
                                // name='email'
                                type="email"
                                className="input w-full mb-3 bg-base-200"
                                placeholder="Email" />

                            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                        </div>

                        {/* password */}
                        <div className='relative'>
                            <legend className="fieldset-legend">Password</legend>
                            {/* <label className="label">Password</label> */}
                            <input
                                {...register('password',
                                    { required: "Password field is required" })}
                                // name='password'
                                type={showEye ? "text" : "password"}
                                className="input w-full mb-5 bg-base-200"
                                placeholder="Password" />
                            <span className='absolute top-10 right-3'>
                                {
                                    showEye ?
                                        <FaEye onClick={() => setShowEye(!showEye)} className='text-xl cursor-pointer' />
                                        :
                                        <FaEyeSlash onClick={() => setShowEye(!showEye)} className='text-xl cursor-pointer' />
                                }
                            </span>
                            {/*  errors will return when field validation fails */}
                            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
                        </div>


                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                </form>

                <p className='text-center text-sm'>Don't have an account? <Link href="/register"><span className='text-red-500 font-semibold'> Register</span></Link></p>
            </div>
        </div>
    );
};

export default LoginPage;