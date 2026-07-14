import React from 'react';
import { ShieldAlert, AlertTriangle, ArrowUpRight, Radio } from 'lucide-react';

const ThreatSection = () => {
    const emergingThreats = [
        {
            id: 1,
            name: "Mirai Botnet Variant",
            severity: "Critical",
            affected: "IoT Devices",
            color: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
            dotColor: "bg-red-500"
        },
        {
            id: 2,
            name: "Phishing Campaign",
            severity: "High",
            affected: "Email Users",
            color: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
            dotColor: "bg-orange-500"
        },
        {
            id: 3,
            name: "SQL Injection Wave",
            severity: "High",
            affected: "Web Apps",
            color: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
            dotColor: "bg-orange-500"
        },
        {
            id: 4,
            name: "Zero-Day Exploit",
            severity: "Critical",
            affected: "Windows OS",
            color: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
            dotColor: "bg-red-500"
        }
    ];

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
            {/* Header */}
            <div className="p-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-red-50 dark:bg-red-900/20 rounded-md">
                        <ShieldAlert size={14} className="text-red-600 dark:text-red-400" />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Emerging Threats
                    </h3>
                </div>
            </div>

            {/* Threats List */}
            <div className="p-3">
                <div className="space-y-1">
                    {emergingThreats.map((threat) => (
                        <div
                            key={threat.id}
                            className="group flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-md p-2 -mx-2 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="flex-shrink-0">
                                    <div className={`w-2 h-2 rounded-full ${threat.dotColor} animate-pulse`}></div>
                                </div>
                                <div className="min-w-0 leading-none">
                                    <p className="text-xs font-medium text-gray-900 dark:text-white truncate group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                                        {threat.name}
                                    </p>
                                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                                        {threat.affected}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium leading-none ${threat.color}`}>
                                    {threat.severity}
                                </span>
                                <ArrowUpRight 
                                    size={12} 
                                    className="text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" 
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* View all threats link */}
                <button className="w-full flex items-center justify-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
                    View all threats
                    <ArrowUpRight size={12} />
                </button>
            </div>
        </div>
    );
};

export default ThreatSection;