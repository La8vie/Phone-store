import { useState, useEffect } from 'react';
import { Timer, Zap } from 'lucide-react';

const FlashSales = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 2,
        minutes: 45,
        seconds: 10
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (unit) => unit.toString().padStart(2, '0');

    return (
        <div className="bg-white my-6 border border-gray-200 shadow-sm rounded-lg overflow-hidden">
            <div className="bg-[#B12704] text-white p-3 flex items-center justify-between px-6">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Zap className="fill-yellow-400 text-yellow-400" />
                        VENTES FLASH
                    </h2>
                    <span className="text-sm font-medium opacity-90 ml-2 hidde md:block">
                        Termine dans :
                    </span>
                    <div className="flex items-center gap-1 font-mono text-lg font-bold bg-black/20 px-2 py-0.5 rounded">
                        <Timer size={18} />
                        <span>{formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}</span>
                    </div>
                </div>
                <button className="text-xs font-bold hover:underline">
                    VOIR TOUTES LES OFFRES
                </button>
            </div>

            {/* Flash Items Scroll */}
            <div className="p-4 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {[
                    { img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', name: 'Pack Gamer Pro', old: '120 000', new: '85 000' },
                    { img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400', name: 'JBL Clone Bass', old: '45 000', new: '22 000' },
                    { img: 'https://images.unsplash.com/photo-1580910051074-3eb6948d3ea4?w=400', name: 'MacBook Air M1', old: '650 000', new: '599 000' },
                    { img: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400', name: 'Ring Light LED', old: '25 000', new: '15 000' },
                    { img: 'https://images.unsplash.com/photo-1556656793-02f13a5ec005?w=400', name: 'AirPods Max', old: '350 000', new: '310 000' },
                ].map((item, idx) => (
                    <div key={idx} className="min-w-[160px] cursor-pointer group hover:bg-gray-50 p-2 rounded transition-colors">
                        <div className="h-32 w-full bg-gray-100 mb-2 rounded overflow-hidden">
                            <img src={item.img} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" alt="" />
                        </div>
                        <div className="text-xs font-bold bg-[#B12704] text-white inline-block px-1 rounded mb-1">
                            -{(100 - (parseInt(item.new.replace(/\s/g, '')) / parseInt(item.old.replace(/\s/g, '')) * 100)).toFixed(0)}%
                        </div>
                        <div className="text-[#B12704] font-bold text-lg leading-none">{item.new} <span className="text-xs">FCFA</span></div>
                        <div className="text-gray-500 text-xs line-through">{item.old} FCFA</div>
                        <div className="text-sm text-gray-700 truncate mt-1">{item.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlashSales;
