import React from 'react';
import Carousel from '../components/dashboard/Carousel';
import LatestNews from '../components/dashboard/LatestNews';
import TopicSection from '../components/dashboard/TopicSection';
import ThreatSection from '../components/dashboard/ThreatSection';

const Dashboard = ({ isSidebarOpen }) => {
    return (
        <div className={`py-6 lg:py-10 transition-all duration-300 ${isSidebarOpen ? 'px-6 lg:px-10' : 'px-6 lg:px-4'}`}>
            <div className="max-w-7xl mx-auto">
                {/* Carousel and Sidebar Section */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Carousel - Takes 3/4 width */}
                    <div className="lg:w-3/4">
                        <Carousel />
                    </div>

                    {/* Right Sidebar - Takes 1/4 width */}
                    <div className="lg:w-1/4 flex flex-col gap-4">
                        {/* Trending Topics */}
                        <TopicSection />
                    </div>
                </div>
                
                {/* Latest News and Threats Section */}
                <div className="flex flex-col lg:flex-row gap-6 mt-4">
                    {/* Latest News - Takes 3/4 width */}
                    <div className="lg:w-3/4">
                        <LatestNews />
                    </div>

                    {/* Emerging Threats - Takes 1/4 width */}
                    <div className="lg:w-1/4">
                        <ThreatSection />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;