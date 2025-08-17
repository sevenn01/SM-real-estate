'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';

function LoginPage() {
    const [emailInput, setEmailInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const router = useRouter();

    const em = 'rahal@gmail.com';
    const pwd = 'rahal123';

    /*
    const handleSubmit = (e) => {
        e.preventDefault();

        if (emailInput === em && passwordInput === pwd) {
            alert('Login successful!');
            localStorage.setItem('isLoggedIn', 'true');
            // Redirect to dashboard or perform other actions
            router.push('/dashboard');
        } else {
            alert('Invalid email or password.');
        }
        
    }*/



  return (
    <div className=" w-full h-[100%] flex items-center justify-center  ">
        <div className='py-10 px-6 text-black/80 flex z-55 flex-col items-center gap-10 justify-center rounded-[10px] bg-white/20 backdrop-blur-2xl shadow-lg w-[400px]'>
            <div className="header flex flex-col items-center">
                <h1 className="text-4xl font-bold text-black/80">Login to I-NAFAT</h1>
                <p className="mt-1 text-[15px] text-black/50">Please enter your credentials to continue.</p>
            </div>
        <form 
            onSubmit={(e) => {
                e.preventDefault();
                if(emailInput === em && passwordInput === pwd) {
                    alert('Login successful!');
                    localStorage.setItem('isLoggedIn', 'true');
                    // Redirect to dashboard or perform other actions
                    router.push('/dashboard');
                } else {
                    alert('Invalid email or password.');
                    console.log('Email:', emailInput, 'Password:', passwordInput);
                }
            }} 
        
            className="w-full space-y-5 ">
            <div>
            <label htmlFor="email"  className="block text-sm font-medium mb-2">
                Email address
            </label>
            <input
                onChange={(e) => setEmailInput(e.target.value)}
                type="email"
                id="email"
                required
                className="email mt-1 px-3 block w-full border-1 rounded-[5px] border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            </div>
            <div>
            <label htmlFor="password"  className="block text-sm font-medium mb-2">
                Password
            </label>
            <input
                onChange={(e) => setPasswordInput(e.target.value)}
                type="password"
                id="password"
                required
                className=" pwd mt-1 px-3 block w-full border-1 rounded-[5px]  border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            </div>
            <button
                type="submit"
                className="w-full rounded-md bg-blue-500 py-2 px-4 text-white hover:bg-blue-600"
            >
            Login
            </button>
        </form>
        <div className="mt-4 text-sm text-gray-500 flex flex-col items-center w-full">
            <span className=''>Real Estate NAFAT © 2025.</span>
            <span className=''>All rights reserved.</span>
        </div>
        </div>
        <div className="absolute z-0 inset-0 select-none">
            <img src="/buildes.png" alt="Background" className="w-full h-full object-cover opacity-20 select-none" />
        </div>
    </div>
  )
}

export default LoginPage