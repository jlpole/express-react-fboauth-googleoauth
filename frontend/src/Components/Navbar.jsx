import { useState } from "react";

export default function Nav({ onLoginClick }) {  // ← dawat prop
  const [isOpen, setIsOpen] = useState(false);

  return (
    // z-20 → z-40 para dili ma-overlap sa carousel
    <nav className="bg-gray-800 fixed w-full z-40 top-0 start-0 border-b border-gray-700">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        <a href="/" className="flex items-center space-x-3">
          <img src="/fg.jpg" className="h-10 rounded-full" alt="Logo" />
          <span className="self-center text-xl text-white font-semibold whitespace-nowrap">
            BuildCart PH
          </span>
        </a>

        <div className="flex md:order-2 space-x-3">
          <button
            onClick={onLoginClick}  // ← gamita ang prop
            type="button"
            className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded text-sm px-3 py-2">
            Get started
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded md:hidden hover:bg-gray-700">
            <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
            </svg>
          </button>
        </div>

        <div className={`${isOpen ? "block" : "hidden"} w-full md:flex md:w-auto md:order-1`}>
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded bg-gray-700 md:space-x-8 md:flex-row md:mt-0 md:border-0 md:bg-gray-800">
            <li><a href="#" className="block py-2 px-3 text-white bg-blue-600 rounded md:bg-transparent md:text-blue-400 md:p-0">Home</a></li>
            <li><a href="#" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-blue-400 md:p-0">About</a></li>
            <li><a href="#" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-blue-400 md:p-0">Products</a></li>
            <li><a href="#" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-blue-400 md:p-0">Contact</a></li>
          </ul>
        </div>

      </div>
   
    </nav>
  );
}