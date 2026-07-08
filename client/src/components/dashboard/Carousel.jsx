import React, { useState, useEffect } from 'react';

const Carousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const slides = [
        {
            id: 1,
            title: "Latest Cyber Threats",
            description: "Stay updated with the most recent cybersecurity threats and vulnerabilities",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
            tag: "Threat Intelligence",
            color: "from-red-500 to-orange-500"
        },
        {
            id: 2,
            title: "Security Best Practices",
            description: "Learn essential security practices to protect your digital assets",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800",
            tag: "Best Practices",
            color: "from-blue-500 to-cyan-500"
        },
        {
            id: 3,
            title: "Tools & Resources",
            description: "Discover powerful cybersecurity tools and resources for professionals",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
            tag: "Resources",
            color: "from-purple-500 to-pink-500"
        },
        {
            id: 4,
            title: "Incident Response",
            description: "Quick guides and templates for effective incident response",
            image: "https://images.unsplash.com/photo-1548092372-0d1bd40894a3?w=800",
            tag: "Response",
            color: "from-green-500 to-teal-500"
        }
    ];

    useEffect(() => {
        let interval;
        if (isAutoPlaying) {
            interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isAutoPlaying, slides.length]);

    const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false); // Pause auto-play briefly
    setTimeout(() => setIsAutoPlaying(true), 5000); // Resume after 5 seconds
    };

    return (
        <div 
            className="relative w-full overflow-hidden rounded-lg shadow-lg"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
        >
            {/* Carousel Container */}
            <div className="relative h-64 sm:h-80 lg:h-96">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                            index === currentSlide 
                                ? 'opacity-100 translate-x-0' 
                                : index < currentSlide 
                                    ? 'opacity-0 -translate-x-full' 
                                    : 'opacity-0 translate-x-full'
                        }`}
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0">
                            <img 
                                src={slide.image} 
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />
                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-75`}></div>
                        </div>

                        {/* Content */}
                        <div className="relative h-full flex flex-col justify-center px-8 sm:px-12 lg:px-16 text-white">
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wider mb-4 w-fit">
                                {slide.tag}
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
                                {slide.title}
                            </h2>
                            <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-lg">
                                {slide.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                            index === currentSlide 
                                ? 'bg-white w-8' 
                                : 'bg-white/50 hover:bg-white/75'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;