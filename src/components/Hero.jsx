import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "iPhone 15 Pro",
        subtitle: "Titane. Si robuste. Si léger. Si pro.",
        bg: "https://images.unsplash.com/photo-1696446700403-1a22c422c544?q=80&w=2000&auto=format&fit=crop",
        color: "from-blue-900 to-black"
    },
    {
        id: 2,
        title: "Galaxy S24 Ultra",
        subtitle: "L'ère de l'IA mobile est là.",
        bg: "https://images.unsplash.com/photo-1707388719812-32c028884964?q=80&w=2000&auto=format&fit=crop",
        color: "from-purple-900 to-black"
    },
    {
        id: 3,
        title: "Gamer Zone",
        subtitle: "Équipez-vous pour la victoire.",
        bg: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000&auto=format&fit=crop",
        color: "from-red-900 to-black"
    }
];

const Hero = () => {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-[400px] md:h-[500px] bg-gray-900 overflow-hidden group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <img
                        src={slides[current].bg}
                        alt={slides[current].title}
                        className="w-full h-full object-cover object-center opacity-60"
                    />

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${slides[current].color} opacity-80 mix-blend-multiply`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131921] via-transparent to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center container">
                        <div className="max-w-xl text-white pl-8 md:pl-16">
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-5xl md:text-7xl font-bold mb-4 leading-tight"
                            >
                                {slides[current].title}
                            </motion.h1>
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-xl md:text-2xl text-gray-200 mb-8"
                            >
                                {slides[current].subtitle}
                            </motion.p>
                            <motion.button
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                whileHover={{ scale: 1.05 }}
                                transition={{ delay: 0.7 }}
                                className="bg-[#FF9900] hover:bg-[#F3A847] text-black font-bold py-3 px-8 rounded-full shadow-lg text-lg"
                            >
                                En savoir plus
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all border border-white/20">
                <ChevronLeft size={24} />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all border border-white/20">
                <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all ${current === index ? 'bg-[#FF9900] w-8' : 'bg-white/50 hover:bg-white'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hero;
