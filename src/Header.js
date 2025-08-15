import React, { useState } from "react";

function Header() {
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { name: "Find Rooms", href: "#rooms" },
        { name: "Universities", href: "#universities" },
        { name: "Cities", href: "#cities" },
        { name: "Services", href: "#services" },
        { name: "About", href: "#about" }
    ];

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo and Brand */}
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">🎓</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Best Students Hall</h1>
                            <p className="text-xs text-gray-500">UK Student Accommodation</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                            </a>
                        ))}
                    </nav>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-4">
                        {/* Help Center */}
                        <button className="hidden md:flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                            <span>💬</span>
                            <span className="text-sm">Help</span>
                        </button>

                        {/* Sign In/Up */}
                        <div className="hidden md:flex items-center space-x-3">
                            <button className="text-gray-700 hover:text-blue-600 font-medium">Sign In</button>
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
                                Sign Up
                            </button>
                        </div>

                        {/* User Menu */}
                        <div
                            onMouseLeave={() => setUserMenuOpen(false)}
                            className="relative hidden md:block"
                        >
                            <button
                                onMouseOver={() => setUserMenuOpen(true)}
                                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm">👤</span>
                                </div>
                                <span className="text-sm text-gray-700">▼</span>
                            </button>

                            <ul
                                className={`absolute right-0 w-48 py-2 mt-2 rounded-lg shadow-xl bg-white border ${userMenuOpen ? "block" : "hidden"}`}
                            >
                                <li className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">📋 My Bookings</li>
                                <li className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">❤️ Saved Properties</li>
                                <li className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">👤 Profile</li>
                                <li className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">⚙️ Settings</li>
                                <li className="border-t px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">🚪 Logout</li>
                            </ul>
                        </div>

                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden text-gray-700 p-2"
                        >
                            <span className="text-2xl">{mobileMenuOpen ? '✕' : '☰'}</span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t bg-white py-4">
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.href}
                                    className="text-gray-700 hover:text-blue-600 font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <div className="flex flex-col space-y-2 pt-4 border-t">
                                <button className="text-left text-gray-700 hover:text-blue-600 font-medium">Sign In</button>
                                <button className="text-left bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg w-fit">
                                    Sign Up
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header;
