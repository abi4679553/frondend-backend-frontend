import React from 'react';
import { User } from "lucide-react";

function Header() {

  const navItems = [
    { id: 1, name: "Home" },
    { id: 2, name: "About" },
    { id: 3, name: "Contact" }
  ];

  const buttons = [
    { id: 1, name: "Log in", color: "bg-blue-900" },
    { id: 2, name: "Sign in", color: "bg-red-900" }
  ];

  return (
    <header className="flex justify-between py-4 ml-[15%] mr-[10%]">

      <div className='flex items-center gap-2 '>
        <User size={35}  />
        <h1 className="text-3xl font-serif hover:text-blue-400 text-blue-900 mt-4">
          Abi
        </h1>
      </div>

      
      <div className="flex gap-[30%] text-xl text-blue-900  mt-4">

        {navItems.map((item) => (
          <a
            key={item.id}
            className="hover:text-blue-400 cursor-pointer"
          >
            {item.name}
          </a>
        ))}

      </div>

      
      <div className="flex gap-8">

        {buttons.map((button) => (
          <button
            key={button.id}
            className={`${button.color} text-white rounded-3xl px-10 py-3 text-xl`}
          >
            {button.name}
          </button>
        ))}

      </div>

    </header>
  );
}

export default Header;