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
            description: "Security researchers discover a severe vulnerability affecting millions of users worldwide. Patch expected within 48 hours.",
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
            description: "A sophisticated ransomware operation has been identified targeting hospitals and medical facilities across Europe.",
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
            description: "Machine learning algorithms are now capable of detecting and responding to threats 60% faster than traditional methods.",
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
            title: "Global Cybersecurity Summit Announces New International Framework",
            description: "World leaders agree on unprecedented cooperation measures to combat cross-border cyber threats and establish security standards.",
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
        <div className="mt-8">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <Newspaper size={20} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            LATEST NEWS
                        </h2>
                    </div>
                </div>
                <button className="hidden sm:flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                    View All News
                    <ArrowRight size={16} />
                </button>
            </div>

            {/* News Cards Grid - 4 in one row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {newsArticles.map((article) => {
                    const Icon = article.icon;
                    const isHovered = hoveredCard === article.id;
                    const isBookmarked = bookmarkedCards.includes(article.id);

                    return (
                        <div
                            key={article.id}
                            className="group relative bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300 cursor-pointer"
                            onMouseEnter={() => setHoveredCard(article.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            {/* Image Section */}
                            <div className="relative h-40 overflow-hidden">
                                <img 
                                    src={article.image} 
                                    alt={article.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                {/* Gradient Overlay on Image */}
                                <div className={`absolute inset-0 bg-gradient-to-t ${article.color} opacity-30 group-hover:opacity-20 transition-opacity`}></div>
                                
                                {/* Category Tag on Image */}
                                <span className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm bg-white/90 dark:bg-gray-900/90 ${article.tagColor}`}>
                                    <Icon size={14} />
                                    {article.category}
                                </span>
                            </div>

                            <div className="p-4">
                                {/* Title */}
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors pr-8">
                                    {article.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                                    {article.description}
                                </p>

                                {/* Meta Info and Bookmark */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={13} />
                                            <span>{new Date(article.date).toLocaleDateString('en-US', { 
                                                month: 'short', 
                                                day: 'numeric', 
                                                year: 'numeric' 
                                            })}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={13} />
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>

                                    {/* Bookmark Button */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleBookmark(article.id);
                                        }}
                                        className={`p-1.5 rounded-lg transition-all duration-200 ${
                                            isBookmarked
                                                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                                : 'text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                                        }`}
                                    >
                                        <Bookmark 
                                            size={16} 
                                            fill={isBookmarked ? 'currentColor' : 'none'}
                                        />
                                    </button>
                                </div>

                                {/* Read More Button (appears on hover) */}
                                <div className={`mt-3 flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 transition-all duration-300 ${
                                    isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                                }`}>
                                    Read More
                                    <ArrowRight size={14} className={isHovered ? 'translate-x-0' : '-translate-x-2'} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Mobile View All Button */}
            <button className="sm:hidden w-full mt-6 flex items-center justify-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors py-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                View All News
                <ArrowRight size={16} />
            </button>
        </div>
    );
};

export default LatestNews;