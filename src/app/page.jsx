'use client'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from "next/image";
import LoginPage from "./components/LoginPage";

export default function Home() {
  const router = useRouter();                                                       
  // This is the main page of the application
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if(isLoggedIn === 'true') {
      console.log('User is already logged in, redirecting to dashboard');
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className=" flex min-h-screen bg-gray-100 flex-col items-center justify-center p-24">
      {/* <h1 className="text-4xl font-bold">Welcome to I-NAFAT</h1>
      <p className="mt-4 text-lg">Your one-stop solution for all your needs.</p> */}
      <LoginPage />
    </div>
  );
}
