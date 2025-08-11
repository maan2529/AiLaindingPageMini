import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Logo / About */}
                    <div>
                        <h2 className="text-2xl font-bold mb-3">MyCompany</h2>
                        <p className="text-gray-400 text-sm">
                            Building amazing experiences with clean and modern web
                            development.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/" className="hover:text-gray-300 transition-colors">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/about"
                                    className="hover:text-gray-300 transition-colors"
                                >
                                    About
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/services"
                                    className="hover:text-gray-300 transition-colors"
                                >
                                    Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/contact"
                                    className="hover:text-gray-300 transition-colors"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="#" className="hover:text-gray-300 transition-colors">
                                🌐
                            </a>
                            <a href="#" className="hover:text-gray-300 transition-colors">
                                📘
                            </a>
                            <a href="#" className="hover:text-gray-300 transition-colors">
                                🐦
                            </a>
                            <a href="#" className="hover:text-gray-300 transition-colors">
                                📸
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} MyCompany. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
