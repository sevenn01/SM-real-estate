import Link from 'next/link';
import React from 'react'
import { RxDashboard } from "react-icons/rx";
import { FaRegBuilding } from "react-icons/fa";
import { LuUsers } from "react-icons/lu";
import { TbContract } from "react-icons/tb";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { IoSettingsOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";


function Links() {
    const links = [
        { icon:<RxDashboard />, name: "Dashboard", href: "/" },
        { icon:<FaRegBuilding />, name: "Projects", href: "/projects" },
        { icon:<LuUsers />, name: "Clients", href: "../dashboard/clients" },
        { icon:<TbContract />, name: "Contracts", href: "/contracts" },
        { icon:<LiaFileInvoiceSolid />, name: "Invoices", href: "/invoices" },
        { icon:<IoSettingsOutline />, name: "Settings", href: "/settings" },
        { icon:<CgProfile />, name: "Profile", href: "/profile" },
        { icon: <IoLogOutOutline />, name: "Logout", href: "/logout" }
      ];

  return (
    // <div className="sidebar w-64 h-full p-5 bg-white flex flex-col items-center rounded-2xl shadow-lg ">
     <div className='w-full flex flex-col items-center '>
     
      <div className="links w-full px-3 mt-15">
        <ul className="flex flex-col space-y-6">
        {links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.href}
              className="flex items-center space-x-3 text-lg font-medium transition-all duration-200 hover:text-green-300 hover:translate-x-1"
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
        
      </div>
      </div>
    // </div>
  )
}

export default Links