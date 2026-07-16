import React from 'react';
import { Shield, Zap, Globe, Lock, TrendingUp, ArrowRight, Newspaper, Bell, Users, Star, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: Shield,
            title: "Real-Time Threat Intelligence",
            description: "Stay ahead of cyber threats with live updates and alerts from global security sources.",
            color: "bg-blue-50 dark:bg-blue-900/20",
            iconColor: "text-blue-600 dark:text-blue-400"
        },
        {
            icon: Zap,
            title: "Instant Security Alerts",
            description: "Receive immediate notifications about vulnerabilities, breaches, and emerging threats.",
            color: "bg-yellow-50 dark:bg-yellow-900/20",
            iconColor: "text-yellow-600 dark:text-yellow-400"
        },
        {
            icon: Globe,
            title: "Global Coverage",
            description: "Comprehensive cybersecurity news from trusted sources around the world.",
            color: "bg-green-50 dark:bg-green-900/20",
            iconColor: "text-green-600 dark:text-green-400"
        },
        {
            icon: Lock,
            title: "Secure & Private",
            description: "Your data is encrypted and protected with enterprise-grade security measures.",
            color: "bg-purple-50 dark:bg-purple-900/20",
            iconColor: "text-purple-600 dark:text-purple-400"
        }
    ];

    const stats = [
        { icon: Newspaper, value: "50K+", label: "Articles" },
        { icon: Bell, value: "10K+", label: "Daily Alerts" },
        { icon: Users, value: "100K+", label: "Users" },
        { icon: Star, value: "4.9", label: "Rating" }
    ];

    const plans = [
        {
            name: "Free",
            price: "$0",
            period: "/month",
            features: [
                "Basic threat alerts",
                "5 articles per day",
                "Email notifications",
                "Community support"
            ],
            highlighted: false
        },
        {
            name: "Pro",
            price: "$12",
            period: "/month",
            features: [
                "Real-time threat intelligence",
                "Unlimited articles",
                "Priority alerts",
                "Advanced analytics",
                "API access",
                "24/7 support"
            ],
            highlighted: true
        },
        {
            name: "Enterprise",
            price: "$49",
            period: "/month",
            features: [
                "Everything in Pro",
                "Custom integrations",
                "Team management",
                "Dedicated support",
                "SLA guarantee",
                "Custom reports"
            ],
            highlighted: false
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <Shield size={20} className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                Cyber<span className="text-blue-600">News</span>
                            </span>
                        </div>

                        {/* Nav Links */}
                        <div className="hidden md:flex items-center gap-8">
                            <a href="#features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Features</a>
                            <a href="#stats" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Stats</a>
                            <a href="#pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Pricing</a>
                        </div>

                        {/* Auth Buttons */}
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => navigate('/login')}
                                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                            >
                                Sign In
                            </button>
                            <button 
                                onClick={() => navigate('/login')}
                                className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-full text-sm font-medium text-blue-600 dark:text-blue-400 mb-6">
                            <Zap size={16} />
                            Stay Ahead of Cyber Threats
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                            Your Gateway to
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500"> Cybersecurity </span>
                            Intelligence
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                            Get real-time updates on the latest cyber threats, vulnerabilities, and security news from trusted sources worldwide.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button 
                                onClick={() => navigate('/dashboard')}
                                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
                            >
                                Explore Dashboard
                                <ArrowRight size={18} />
                            </button>
                            <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium px-8 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

                {/* Background Gradient */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-blue-500/10 to-transparent rounded-full blur-3xl -z-10" />
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Why Choose CyberNews?
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            We provide comprehensive cybersecurity coverage with cutting-edge features designed for professionals.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
                                    <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                                        <Icon size={24} className={feature.iconColor} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section id="stats" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div key={index} className="text-center">
                                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full mb-4">
                                        <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        {stat.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Simple Pricing Plans
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Choose the perfect plan for your needs. Upgrade anytime as your requirements grow.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {plans.map((plan, index) => (
                            <div 
                                key={index} 
                                className={`relative bg-white dark:bg-gray-900 rounded-2xl p-8 border ${
                                    plan.highlighted 
                                        ? 'border-blue-500 dark:border-blue-400 shadow-xl shadow-blue-500/10' 
                                        : 'border-gray-100 dark:border-gray-800'
                                }`}
                            >
                                {plan.highlighted && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                                        Popular
                                    </div>
                                )}
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    {plan.name}
                                </h3>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                                    <span className="text-gray-500 dark:text-gray-400">{plan.period}</span>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button 
                                    className={`w-full py-2.5 rounded-lg font-medium text-sm transition-colors ${
                                        plan.highlighted
                                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                            : 'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                    }`}
                                >
                                    Get Started
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-100 dark:border-gray-800 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                                <Shield size={14} className="text-white" />
                            </div>
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                CyberNews
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            © 2024 CyberNews. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;