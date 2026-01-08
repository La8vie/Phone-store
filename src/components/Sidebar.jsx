import { Star } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="w-64 hidden lg:block flex-shrink-0 pr-4">
            {/* Category */}
            <div className="mb-6">
                <h3 className="font-bold mb-2">Catégories</h3>
                <ul className="text-sm space-y-1 pl-2">
                    <li><a href="#" className="hover:text-[var(--primary)] text-black font-medium">Smartphones</a></li>
                    <li><a href="#" className="hover:text-[var(--primary)] text-gray-600">Accessoires</a></li>
                    <li><a href="#" className="hover:text-[var(--primary)] text-gray-600">Étuis et coques</a></li>
                    <li><a href="#" className="hover:text-[var(--primary)] text-gray-600">Chargeurs</a></li>
                </ul>
            </div>

            {/* Customer Reviews */}
            <div className="mb-6">
                <h3 className="font-bold mb-2">Moyenne des commentaires clients</h3>
                <div className="space-y-1 cursor-pointer">
                    {[4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center gap-1 hover:text-[var(--primary)]">
                            <div className="flex text-[#DE7921]">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={i < rating ? "currentColor" : "none"}
                                        stroke={i < rating ? "none" : "#DE7921"}
                                        className={i < rating ? "" : "text-gray-400"}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">& plus</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Brands */}
            <div className="mb-6">
                <h3 className="font-bold mb-2">Marques</h3>
                <div className="space-y-1">
                    {['Apple', 'Samsung', 'Google', 'Xiaomi', 'Sony'].map((brand) => (
                        <div key={brand} className="flex items-center gap-2">
                            <input type="checkbox" id={brand} className="accent-[var(--primary)]" />
                            <label htmlFor={brand} className="text-sm cursor-pointer hover:text-[var(--primary)]">{brand}</label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div className="mb-6">
                <h3 className="font-bold mb-2">Prix</h3>
                <ul className="text-sm space-y-1 pl-2 text-gray-600">
                    <li className="hover:text-[var(--primary)] cursor-pointer">Jusqu'à 20€</li>
                    <li className="hover:text-[var(--primary)] cursor-pointer">20€ à 50€</li>
                    <li className="hover:text-[var(--primary)] cursor-pointer">50€ à 100€</li>
                    <li className="hover:text-[var(--primary)] cursor-pointer">Plus de 100€</li>
                </ul>
            </div>
        </aside>
    );
};

export default Sidebar;
