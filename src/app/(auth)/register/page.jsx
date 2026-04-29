"use client";
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';


const RegisterPage = () => {

    // use of react hook form
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm();

    const handleRegisterFunc = async (data) => {
        console.log(data); //react hook use koray ar preventdefault use korte hoynai

        const { name, photo, email, password } = data;


        // now connect authentication system
        const { data: res, error } = await authClient.signUp.email(
            {
                name: name,
                email: email,
                password: password,
                image: photo,
                callbackURL: "/"
            }
        );

        console.log("FROM REGISTER PAGE: ", res, error);

        if (error) {
            alert(error.message);
        }
        if (res) {
            alert("Registration successful");
        }

    }

    const [showEye, setShowEye] = useState(false);

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-20 rounded-xl bg-white'>
                <h2 className='font-bold text-2xl text-center'>Register Your Account</h2>

                <div className='divider my-5'></div>

                <form onSubmit={handleSubmit(handleRegisterFunc)}>
                    <fieldset className="fieldset rounded-box w-sm p-4">

                        <legend className="fieldset-legend">Your Name</legend>
                        <input
                            {...register("name", { required: "Name is required" })}
                            type="text"
                            className="input w-full mb-3 bg-base-200"
                            placeholder="Enter your name" />

                        {errors.name && <p className="text-red-600">{errors.name.message}</p>}

                        <legend className="fieldset-legend">Photo URL</legend>
                        <input
                            {...register("photo", { required: "Photo URL is required" })}
                            type="text"
                            className="input w-full mb-3 bg-base-200"
                            placeholder="Photo URL" />

                        {errors.photo && <p className="text-red-600">{errors.photo.message}</p>}

                        <legend className="fieldset-legend ">Email Address</legend>
                        {/* <label className="label">Email Address</label> */}
                        <input
                            {...register("email", { required: "Email is required" })}
                            type="email"
                            className="input w-full mb-3 bg-base-200"
                            placeholder="Email" />

                        {errors.email && <p className="text-red-600">{errors.email.message}</p>}

                        <legend className="fieldset-legend">Password</legend>
                        {/* <label className="label">Password</label> */}
                        <div className='relative'>
                            <input
                                {...register("password", { required: "Password is required" })}
                                type={showEye ? "text" : "password"}
                                className="input w-full mb-3 bg-base-200"
                                placeholder="Password" />
                            <span className='absolute top-2 right-3'>
                                {
                                    showEye ?
                                        <FaEye onClick={() => setShowEye(!showEye)} className='text-xl cursor-pointer' />
                                        :
                                        <FaEyeSlash onClick={() => setShowEye(!showEye)} className='text-xl cursor-pointer' />
                                }
                            </span>
                        </div>
                        {errors.password && <p className="text-red-600">{errors.password.message}</p>}

                        <label className="label">
                            <input type="checkbox" defaultChecked={false} className="checkbox" required />
                            Accept Terms & Conditions
                        </label>

                        <button className="btn btn-neutral mt-4">Register</button>
                    </fieldset>
                </form>


            </div>
        </div>
    );
};

export default RegisterPage;