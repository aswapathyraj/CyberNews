import React from 'react';
import { TrendingUp, Hash, ArrowUpRight } from 'lucide-react';

const TopicSection = () => {
    const trendingTopics = [
        { id: 1, tag: "#ZeroDay", posts: "2.4K posts", trending: true },
        { id: 2, tag: "#Ransomware", posts: "1.8K posts", trending: true },
        { id: 3, tag: "#CloudSecurity", posts: "3.2K posts", trending: true },
        { id: 4, tag: "#AIinCyber", posts: "5.1K posts", trending: true },
        { id: 5, tag: "#CyberAttack", posts: "4.3K posts", trending: true },
    ];

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden h-full flex flex-col">
            {/* Header */}
            <div className="p-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                        <TrendingUp size={14} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Trending Topics
                    </h3>
                </div>
            </div>

            {/* Topics List */}
            <div className="flex-1 p-3 flex flex-col justify-center">
                <div className="space-y-1">
                    {trendingTopics.map((topic) => (
                        <div
                            key={topic.id}
                            className="group flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-md p-2 -mx-2 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="flex-shrink-0">
                                    <Hash size={14} className="text-gray-400 dark:text-gray-500 group-hover:text-blue-500 transition-colors" />
                                </div>
                                <div className="min-w-0 leading-none">
                                    <p className="text-xs font-medium text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {topic.tag}
                                    </p>
                                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                                        {topic.posts}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                {topic.trending && (
                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 leading-none">
                                        Hot
                                    </span>
                                )}
                                <ArrowUpRight 
                                    size={12} 
                                    className="text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" 
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* View all topics link */}
                <button className="w-full flex items-center justify-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
                    View all topics
                    <ArrowUpRight size={12} />
                </button>
            </div>
        </div>
    );
};

export default TopicSection;