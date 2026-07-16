import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Sidebar from './components/dashboard/SideBar';
import Navbar from './components/Navbar';

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeItem, setActiveItem] = useState('Dashboard');

    return (
        <Router>
            <Routes>
                {/* Landing Page - Home Route */}
                <Route path="/" element={<Landing />} />
                
                {/* Login Page */}
                <Route path="/login" element={<Login />} />
                
                {/* Dashboard Layout with Sidebar and Navbar */}
                <Route
                    path="/dashboard/*"
                    element={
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
                                    <Routes>
                                        <Route path="/" element={<Dashboard isSidebarOpen={isSidebarOpen} />} />
                                    </Routes>
                                </main>
                            </div>
                        </div>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;