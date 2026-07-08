import React from 'react';
import Carousel from '../components/dashboard/Carousel';
import LatestNews from '../components/dashboard/LatestNews';

const Dashboard = ({ isSidebarOpen }) => {
    return (
        <div className={`py-6 lg:py-10 transition-all duration-300 ${isSidebarOpen ? 'px-6 lg:px-10' : 'px-6 lg:px-4'}`}>
            <div className="max-w-7xl mx-auto">
                {/* Carousel Component */}
                <Carousel />
                
                {/* Latest News Section */}
                <LatestNews />
            </div>
        </div>
    );
};

export default Dashboard;