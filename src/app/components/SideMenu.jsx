'use client';
import React from 'react';
import Links from './Links';

function SideMenu() {
  return (
    <aside className="w-72 h-full fixed top-0 left-0 bg-gradient-to-b from-green-900 via-green-700 to-gray-200 text-white shadow-xl rounded-r-3xl py-10 px-6 hidden min-[900px]:flex flex-col justify-between">
      <div>
        <h2 className="text-3xl font-extrabold mb-10 tracking-wide text-center">I-NAFAT</h2>
        <Links />
      </div>
      {/* <p className="text-xs text-gray-500 text-center mt-10">© 2025 I-NAFAT. All rights reserved.</p> */}
      <div className="mt-10 text-center text-gray-1s00 text-xs">
          © 2025 I-NAFAT. All rights reserved.
      </div>
    </aside>
  );
}

export default SideMenu;