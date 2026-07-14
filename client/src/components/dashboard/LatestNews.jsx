import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Shield, AlertTriangle, Zap, Globe, Bookmark, Newspaper } from 'lucide-react';

const LatestNews = () => {
    const [hoveredCard, setHoveredCard] = useState(null);
    const [bookmarkedCards, setBookmarkedCards] = useState([]);

    const toggleBookmark = (id) => {
        setBookmarkedCards(prev => 
            prev.includes(id) 
                ? prev.filter(cardId => cardId !== id)
                : [...prev, id]
        );
    };

    const newsArticles = [
        {
            id: 1,
            title: "Critical Zero-Day Vulnerability Found in Popular VPN Software",
            category: "Vulnerability",
            date: "2024-01-15",
            readTime: "5 min read",
            icon: Shield,
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop",
            color: "from-red-500 to-orange-500",
            tagColor: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
        },
        {
            id: 2,
            title: "New Ransomware Group Targets Healthcare Organizations",
            category: "Threat Alert",
            date: "2024-01-14",
            readTime: "4 min read",
            icon: AlertTriangle,
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=400&h=200&fit=crop",
            color: "from-yellow-500 to-orange-500",
            tagColor: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400"
        },
        {
            id: 3,
            title: "AI-Powered Security Tools Revolutionize Threat Detection",
            category: "Technology",
            date: "2024-01-13",
            readTime: "6 min read",
            icon: Zap,
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=200&fit=crop",
            color: "from-blue-500 to-cyan-500",
            tagColor: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
        },
        {
            id: 4,
            title: "Global Cybersecurity Summit Announces New Framework",
            category: "Policy",
            date: "2024-01-12",
            readTime: "7 min read",
            icon: Globe,
            image: "https://images.unsplash.com/photo-1548092372-0d1bd40894a3?w=400&h=200&fit=crop",
            color: "from-purple-500 to-pink-500",
            tagColor: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
        }
    ];

    return (
        <div className="-mt-12">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                        <Newspaper size={18} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                            LATEST NEWS
                        </h2>
                    </div>
                </div>
                <button className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                    View All News
                    <ArrowRight size={14} />
                </button>
            </div>

            {/* News Cards Grid - 4 in one row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                {newsArticles.map((article) => {
                    const Icon = article.icon;
                    const isHovered = hoveredCard === article.id;
                    const isBookmarked = bookmarkedCards.includes(article.id);

                    return (
                        <div
                            key={article.id}
                            className="group relative bg-white dark:bg-gray-900 rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300 cursor-pointer"
                            onMouseEnter={() => setHoveredCard(article.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            {/* Image Section */}
                            <div className="relative h-28 overflow-hidden">
                                <img 
                                    src={article.image} 
                                    alt={article.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                {/* Gradient Overlay on Image */}
                                <div className={`absolute inset-0 bg-gradient-to-t ${article.color} opacity-30 group-hover:opacity-20 transition-opacity`}></div>
                                
                                {/* Category Tag on Image */}
                                <span className={`absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-sm bg-white/90 dark:bg-gray-900/90 ${article.tagColor}`}>
                                    <Icon size={12} />
                                    {article.category}
                                </span>
                            </div>

                            <div className="p-3">
                                {/* Title */}
                                <h3 className="text-xs font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors pr-6 leading-tight">
                                    {article.title}
                                </h3>

                                {/* Meta Info and Bookmark */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={11} />
                                            <span>{new Date(article.date).toLocaleDateString('en-US', { 
                                                month: 'short', 
                                                day: 'numeric', 
                                                year: 'numeric' 
                                            })}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={11} />
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>

                                    {/* Bookmark Button */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleBookmark(article.id);
                                        }}
                                        className={`p-1 rounded-md transition-all duration-200 ${
                                            isBookmarked
                                                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                                : 'text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                                        }`}
                                    >
                                        <Bookmark 
                                            size={14} 
                                            fill={isBookmarked ? 'currentColor' : 'none'}
                                        />
                                    </button>
                                </div>

                                {/* Read More Button (appears on hover) */}
                                <div className={`mt-2 flex items-center gap-1.5 text-[11px] font-medium text-blue-600 dark:text-blue-400 transition-all duration-300 ${
                                    isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                                }`}>
                                    Read More
                                    <ArrowRight size={12} className={isHovered ? 'translate-x-0' : '-translate-x-2'} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Mobile View All Button */}
            <button className="sm:hidden w-full mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg">
                View All News
                <ArrowRight size={14} />
            </button>
        </div>
    );
};

export default LatestNews;