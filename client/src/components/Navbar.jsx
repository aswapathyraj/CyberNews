import React, { useState } from 'react';
import { Search, Bell, Bookmark, User, ChevronDown } from 'lucide-react';

const Navbar = ({ isSidebarOpen }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [notifications] = useState(3);

    return (
        <nav className="sticky top-0 z-30 bg-white dark:bg-gray-950">
            <div className="px-6 lg:px-10">
                <div className="flex items-center justify-end h-16 gap-4">
                    {/* Search Bar – now part of the right-side group */}
                    <div className="w-full max-w-xs lg:max-w-md">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search for news, tools, threats, vulnerabilities..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-4 pr-10 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-lg text-[12px] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200"
                            />
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        </div>
                    </div>

                    {/* Icons group */}
                    <div className="flex items-center gap-2">
                        {/* Notification */}
                        <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200">
                            <Bell size={25} />
                            {notifications > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-red-500 text-white text-[8px] font-normal rounded-full flex items-center justify-center">
                                    {notifications}
                                </span>
                            )}
                        </button>
                        {/* Bookmark */}
                        <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200">
                            <Bookmark size={25} />
                        </button>
                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-2 p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
                            >
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                                    <User size={16} className="text-white" />
                                </div>
                                <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-200">John Doe</span>
                                <ChevronDown size={16} className="hidden sm:block" />
                            </button>
                            {isProfileOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-lg shadow-lg py-1 z-20">
                                        <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">John Doe</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">john@example.com</p>
                                        </div>
                                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Profile</button>
                                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Settings</button>
                                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Bookmarks</button>
                                        <div className="border-t border-gray-100 dark:border-gray-800 mt-1">
                                            <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Sign Out</button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;