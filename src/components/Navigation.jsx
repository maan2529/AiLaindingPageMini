import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";


const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { name: "Features", to: "#features" },
        { name: "Pricing", to: "#pricing" },
        { name: "Reviews", to: "#reviews" },
    ];

    return (
        <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50 ">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="logo">
                    <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight cursor-pointer">
                        AI Landing Page
                    </h1>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8">
                    {menuItems.map((item) => (
                        <HashLink
                            smooth
                            to={item.to}
                            scroll={(el) => el.scrollIntoView({ behavior: "smooth", block: "start" })}
                            className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.name}
                        </HashLink>

                    ))}
                </ul>

                {/* Sign in Button (Desktop) */}
                <div className="hidden md:block">
                    <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-all duration-200">
                        Sign in
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? "X" : <i class="ri-menu-3-line"></i>}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {
                isOpen && (
                    <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
                        {menuItems.map((item) => (
                            <div
                                key={item}
                                className="block text-gray-600 hover:text-gray-900 cursor-pointer"
                            >
                                {item}
                            </div>
                        ))}
                        <button className="w-full px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-all duration-200">
                            Sign in
                        </button>
                    </div>
                )
            }
        </nav >
    );
};

export default Navigation;
