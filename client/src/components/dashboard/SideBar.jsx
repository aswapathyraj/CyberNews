import React from 'react';
import {
    LayoutDashboard,
    Newspaper,
    ShieldAlert,
    Wrench,
    Bookmark,
    LogOut,
    Menu,
    X,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen, activeItem, setActiveItem }) => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Latest News', icon: Newspaper },
        { name: 'Threats', icon: ShieldAlert },
        { name: 'Tools & Resources', icon: Wrench },
        { name: 'Bookmarks', icon: Bookmark },
    ];

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-900 shadow-lg border border-gray-200 dark:border-gray-700"
            >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Sidebar */}
            <div className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 transition-all duration-300 ease-in-out z-40
                ${isOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden lg:overflow-visible font-sans`}>

                <div className="flex flex-col h-full relative">
                    {/* Header / Logo */}
                    <div className="px-5 pt-6 pb-4 border-b border-gray-100 dark:border-gray-800 relative">
                        <div className={`flex items-center ${isOpen ? 'justify-start' : 'lg:justify-center'}`}>
                            <div className={`transition-opacity duration-200 ${isOpen ? 'opacity-100 -mt-2' : 'lg:hidden'}`}>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 flex-shrink-0 -mt-4">
                                        <img 
                                            src="/logo.png" 
                                            alt="Cyber News Logo"
                                            className="w-full h-full object-contain rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-[23px] tracking-[3px] text-gray-900 dark:text-white leading-none whitespace-nowrap">
                                            CYBER
                                        </div>
                                        <div className="font-semibold text-[19px] tracking-[3px] text-[#00f0ff] leading-1 -mt-0.5 whitespace-nowrap">
                                            NEWS
                                        </div>
                                        <div className="text-[8px] tracking-[1.2px] font-medium text-gray-400 dark:text-gray-500 uppercase leading-[1] mt-1 whitespace-nowrap">
                                            STAY AHEAD. STAY SECURE.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Show only logo when collapsed */}
                            <div className={`${isOpen ? 'hidden' : 'lg:block'}`}>
                                <div className="w-9 h-9">
                                    <img 
                                        src="/logo.png" 
                                        alt="Cyber News Logo"
                                        className="w-full h-full object-contain rounded-xl"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Collapse Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="hidden lg:flex absolute -right-3 top-4 w-6 h-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full items-center justify-center shadow-sm hover:shadow-md transition-all duration-200 z-50 hover:border-gray-300 dark:hover:border-gray-600"
                        >
                            {isOpen ? (
                                <ChevronLeft size={14} className="text-gray-400" strokeWidth={2} />
                            ) : (
                                <ChevronRight size={14} className="text-gray-400" strokeWidth={2} />
                            )}
                        </button>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="flex-1 px-3 py-4 overflow-y-auto">
                        <ul className="space-y-0.5">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeItem === item.name;

                                return (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => setActiveItem(item.name)}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200
                                                ${isActive 
                                                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
                                                }
                                                ${isOpen ? '' : 'lg:justify-center'}`}
                                        >
                                            <Icon size={18} className="flex-shrink-0" strokeWidth={isActive ? 2 : 1.5} />
                                            <span className={`text-sm transition-opacity duration-200 whitespace-nowrap ${isOpen ? 'opacity-100' : 'lg:hidden'}`}>
                                                {item.name}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Footer */}
                    <div className="p-3 border-t border-gray-100 dark:border-gray-800">
                        <button 
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-200
                                text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 dark:hover:text-red-400
                                ${isOpen ? '' : 'lg:justify-center'}`}
                        >
                            <LogOut size={18} strokeWidth={1.5} />
                            <span className={`transition-opacity duration-200 whitespace-nowrap ${isOpen ? 'opacity-100' : 'lg:hidden'}`}>
                                Logout
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Overlay */}
            {isOpen && (
                <div className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-30" onClick={() => setIsOpen(false)} />
            )}
        </>
    );
};

export default Sidebar;