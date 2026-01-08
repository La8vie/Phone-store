// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const CategoryCard = ({ title, items, linkText = "Voir plus", type = "single", cta = false }) => {
    if (cta) {
        return (
            <div className="bg-white p-6 z-30 relative flex flex-col justify-center gap-4 h-full shadow-sm">
                <h3 className="text-xl font-bold">{title}</h3>
                <button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-md py-2 text-sm text-black shadow-sm font-medium">
                    Identifiez-vous pour commander
                </button>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-5 z-30 relative flex flex-col h-full shadow-sm cursor-pointer hover:shadow-md transition-shadow"
        >
            <h3 className="text-xl font-bold mb-4">{title}</h3>

            <div className="flex-grow mb-4">
                {type === "quad" ? (
                    <div className="grid grid-cols-2 gap-4 h-full">
                        {items.map((item, idx) => (
                            <div key={idx} className="flex flex-col gap-1">
                                <div className="bg-gray-100 overflow-hidden flex items-center justify-center h-28">
                                    <img src={item.image} alt={item.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                                </div>
                                <span className="text-xs text-gray-700 font-medium">{item.label}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="h-full bg-gray-100 overflow-hidden flex items-center justify-center">
                        <img src={items[0].image} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                )}
            </div>

            <a href="#" className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline font-medium mt-auto">
                {linkText}
            </a>
        </motion.div>
    );
};

export default CategoryCard;
