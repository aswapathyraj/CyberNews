import React from 'react';
import { TrendingUp, ArrowRight, TrendingDown, Cpu, Shield, Lock, Fingerprint } from 'lucide-react';

const TrendingSection = () => {
    const trendingArticles = [
        {
            id: 1,
            title: "AI-Powered Cyber Attacks Rise",
            increaseRate: "+45%",
            isUp: true,
            icon: Cpu,
            iconBg: "bg-purple-50 dark:bg-purple-900/20",
            iconColor: "text-purple-600 dark:text-purple-400"
        },
        {
            id: 2,
            title: "Blockchain Security Protocols",
            increaseRate: "+32%",
            isUp: true,
            icon: Shield,
            iconBg: "bg-blue-50 dark:bg-blue-900/20",
            iconColor: "text-blue-600 dark:text-blue-400"
        },
        {
            id: 3,
            title: "Zero Trust Architecture Guide",
            increaseRate: "+58%",
            isUp: true,
            icon: Lock,
            iconBg: "bg-green-50 dark:bg-green-900/20",
            iconColor: "text-green-600 dark:text-green-400"
        },
        {
            id: 4,
            title: "Quantum Computing Threats",
            increaseRate: "+28%",
            isUp: true,
            icon: Fingerprint,
            iconBg: "bg-red-50 dark:bg-red-900/20",
            iconColor: "text-red-600 dark:text-red-400"
        }
    ];

    return (
        <div className="mt-6">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-orange-50 dark:bg-orange-900/20 rounded-md">
                        <TrendingUp size={14} className="text-orange-600 dark:text-orange-400" />
                    </div>
                    <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                        TRENDING NOW
                    </h2>
                </div>
            </div>

            {/* Trending Cards - 4 in one row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {trendingArticles.map((article) => {
                    const Icon = article.icon;
                    
                    return (
                        <div
                            key={article.id}
                            className="group relative bg-white dark:bg-gray-900 rounded-md border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-sm hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200 cursor-pointer"
                        >
                            <div className="p-2.5">
                                {/* Icon and Title Row */}
                                <div className="flex items-start gap-2 mb-2">
                                    {/* Icon */}
                                    <div className={`p-1.5 ${article.iconBg} rounded-md flex-shrink-0`}>
                                        <Icon size={14} className={article.iconColor} />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-[11px] font-medium text-gray-900 dark:text-white line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-tight">
                                        {article.title}
                                    </h3>
                                </div>

                                {/* Increase Rate */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-0.5">
                                            {article.isUp ? (
                                                <TrendingUp size={10} className="text-green-500" />
                                            ) : (
                                                <TrendingDown size={10} className="text-red-500" />
                                            )}
                                            <span className={`text-[10px] font-medium ${article.isUp ? 'text-green-500' : 'text-red-500'}`}>
                                                {article.increaseRate}
                                            </span>
                                        </div>
                                        <span className="text-[9px] text-gray-400 dark:text-gray-500">
                                            this week
                                        </span>
                                    </div>
                                    <ArrowRight size={12} className="text-orange-600 dark:text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TrendingSection;