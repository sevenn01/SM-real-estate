'use client'
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SideMenu from "../components/SideMenu";
import MobileMenu from "../components/MobileMenu";

const Layout = ({ children }) => {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    // Perform any necessary side effects here
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if(isLoggedIn === 'true') {
      setIsAuthenticated(true);
    }else{
      console.log('User is not logged in, redirecting to home page');
      router.push('/');
    }
  }, [router]);

  if (isAuthenticated === null) {
    return <div >Loading...</div>;
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 flex max-[900px]:flex-col ">
      <MobileMenu />
      <SideMenu />
      
      {/* <button onClick={() => {
        localStorage.removeItem('isLoggedIn');
        router.push('/');
      }} className="bg-blue-500 text-white py-2 px-4 rounded">Logout</button>
      */}
      <main className="w-full h-full ml-72 max-[900px]:ml-0">{children}</main>
    </div>
  );
};

export default Layout;
