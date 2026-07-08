import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/dashboard/SideBar';
import Navbar from './components/Navbar';

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeItem, setActiveItem] = useState('Dashboard');

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
            <Sidebar 
                isOpen={isSidebarOpen} 
                setIsOpen={setIsSidebarOpen}
                activeItem={activeItem}
                setActiveItem={setActiveItem}
            />

            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                <Navbar isSidebarOpen={isSidebarOpen} />
                <main className="flex-1">
                    <Dashboard isSidebarOpen={isSidebarOpen} />
                </main>
            </div>
        </div>
    );
}

export default App;