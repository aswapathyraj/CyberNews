import React, { useState } from 'react';
import { Wrench, ArrowRight, Download, Star, ExternalLink, Radio, Terminal, ScanSearch } from 'lucide-react';

const ToolsSection = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const tools = [
        {
            id: 1,
            name: "Wireshark",
            description: "Network protocol analyzer",
            category: "Network Analysis",
            downloads: "2.5M",
            rating: 4.8,
            icon: Radio,
            iconBg: "bg-blue-50 dark:bg-blue-900/20",
            iconColor: "text-blue-600 dark:text-blue-400",
            tagColor: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
        },
        {
            id: 2,
            name: "Metasploit",
            description: "Penetration testing framework",
            category: "Pen Testing",
            downloads: "1.8M",
            rating: 4.7,
            icon: Terminal,
            iconBg: "bg-red-50 dark:bg-red-900/20",
            iconColor: "text-red-600 dark:text-red-400",
            tagColor: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
        },
        {
            id: 3,
            name: "Nmap",
            description: "Network discovery & security auditing",
            category: "Network Scanning",
            downloads: "3.2M",
            rating: 4.9,
            icon: ScanSearch,
            iconBg: "bg-green-50 dark:bg-green-900/20",
            iconColor: "text-green-600 dark:text-green-400",
            tagColor: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
        }
    ];

    return (
        <div className="mt-6">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-green-50 dark:bg-green-900/20 rounded-md">
                        <Wrench size={14} className="text-green-600 dark:text-green-400" />
                    </div>
                    <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                        LATEST TOOLS
                    </h2>
                </div>
                <button className="flex items-center gap-1 text-[11px] font-medium text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors">
                    View All Tools
                    <ArrowRight size={12} />
                </button>
            </div>

            {/* Tools Grid - 3 in one row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {tools.map((tool) => {
                    const Icon = tool.icon;
                    const isHovered = hoveredCard === tool.id;

                    return (
                        <div
                            key={tool.id}
                            className="group relative bg-white dark:bg-gray-900 rounded-md border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-sm hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200 cursor-pointer"
                            onMouseEnter={() => setHoveredCard(tool.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <div className="p-2.5">
                                {/* Icon and Name */}
                                <div className="flex items-center gap-2 mb-2">
                                    <div className={`p-1.5 ${tool.iconBg} rounded-md flex-shrink-0`}>
                                        <Icon size={14} className={tool.iconColor} />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-[11px] font-medium text-gray-900 dark:text-white truncate group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                                            {tool.name}
                                        </h3>
                                        <p className="text-[9px] text-gray-500 dark:text-gray-400 truncate">
                                            {tool.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Category Tag */}
                                <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium ${tool.tagColor}`}>
                                    {tool.category}
                                </span>

                                {/* Stats */}
                                <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-2 text-[9px] text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-0.5">
                                            <Download size={9} />
                                            <span>{tool.downloads}</span>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                            <Star size={9} className="text-yellow-500" />
                                            <span>{tool.rating}</span>
                                        </div>
                                    </div>
                                    <ExternalLink 
                                        size={11} 
                                        className="text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" 
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Mobile View All Button */}
            <button className="sm:hidden w-full mt-3 flex items-center justify-center gap-1 text-[11px] font-medium text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors py-2 border border-gray-200 dark:border-gray-700 rounded-lg">
                View All Tools
                <ArrowRight size={12} />
            </button>
        </div>
    );
};

export default ToolsSection;