import Hero from './Hero';
import CategoryCard from './CategoryCard';
import FlashSales from './FlashSales';
import TrustBanner from './TrustBanner';

const Home = () => {
    const cards = [
        {
            id: 1,
            title: "L'univers Apple",
            type: "single",
            items: [{ image: "https://images.unsplash.com/photo-1696446700508-25e2e8e39023?q=80&w=800&auto=format&fit=crop" }],
            linkText: "Voir les iPhone 15"
        },
        {
            id: 2,
            title: "Samsung Galaxy & Plus",
            type: "quad",
            items: [
                { label: "Galaxy S24", image: "https://images.unsplash.com/photo-1707388719812-32c028884964?q=80&w=400&auto=format&fit=crop" },
                { label: "Galaxy Z Flip", image: "https://images.unsplash.com/photo-1631281987593-90d56c49e7b4?q=80&w=400&auto=format&fit=crop" },
                { label: "Galaxy A Series", image: "https://images.unsplash.com/photo-1610945265078-38584e27aa27?q=80&w=400&auto=format&fit=crop" },
                { label: "Tab S9", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400&auto=format&fit=crop" }
            ],
            linkText: "Voir tout Samsung"
        },
        {
            id: 3,
            title: "Redmi & Techno",
            type: "quad",
            items: [
                { label: "Redmi Note 13", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff23?q=80&w=400&auto=format&fit=crop" },
                { label: "Techno Camon", image: "https://images.unsplash.com/photo-1551817958-c1e8784fc74a?q=80&w=400&auto=format&fit=crop" },
                { label: "Poco X6", image: "https://images.unsplash.com/photo-1592911227376-b997c2317765?q=80&w=400&auto=format&fit=crop" },
                { label: "Infinix", image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=400&auto=format&fit=crop" }
            ],
            linkText: "Voir les smartphones Android"
        },
        {
            id: 4,
            title: "Connectez-vous",
            type: "single",
            cta: true,
            items: []
        }
    ];

    return (
        <div className="bg-[#EAEDED] pb-8">
            <Hero />

            <div className="container -mt-40 relative z-10 mb-8">
                {/* Category Cards Grid 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                    {cards.map(card => (
                        <CategoryCard
                            key={card.id}
                            title={card.title}
                            items={card.items}
                            type={card.type}
                            linkText={card.linkText}
                            cta={card.cta}
                        />
                    ))}
                </div>

                {/* Flash Sales Section */}
                <FlashSales />

                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-4">
                    <CategoryCard
                        title="Accessoires Indispensables"
                        type="quad"
                        items={[
                            { label: "Coques", image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?q=80&w=400&auto=format&fit=crop" },
                            { label: "Protections écran", image: "https://images.unsplash.com/photo-1603351154351-5cf99bc5f16d?q=80&w=400&auto=format&fit=crop" },
                            { label: "Chargeurs", image: "https://images.unsplash.com/photo-1622737133809-d95047b9e673?q=80&w=400&auto=format&fit=crop" },
                            { label: "Écouteurs", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop" }
                        ]}
                        linkText="Voir tous les accessoires"
                    />
                    <div className="bg-white p-4 flex flex-col justify-center items-center text-center shadow-sm">
                        <h3 className="font-bold text-lg mb-2">Reprise Mobile</h3>
                        <p className="text-sm text-gray-600 mb-4">Échangez votre ancien smartphone contre un bon d'achat immédiat.</p>
                        <img src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=600&auto=format&fit=crop" alt="Trade In" className="w-32 mx-auto rounded" />
                    </div>
                    <CategoryCard
                        title="Nouveautés Techno"
                        type="single"
                        items={[{ image: "https://images.unsplash.com/photo-1550029402-226115b7c579?q=80&w=800&auto=format&fit=crop" }]}
                        linkText="Découvrir la série Camon"
                    />
                    <CategoryCard
                        title="Audio Premium"
                        type="quad"
                        items={[
                            { label: "AirPods", image: "https://images.unsplash.com/photo-1629367494173-c78a56567877?q=80&w=400&auto=format&fit=crop" },
                            { label: "Galaxy Buds", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop" },
                            { label: "Casques Sony", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=400&auto=format&fit=crop" },
                            { label: "Enceintes", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=400&auto=format&fit=crop" }
                        ]}
                        linkText="Voir l'univers Audio"
                    />
                </div>

                {/* Trust Banner */}
                <TrustBanner />
            </div>
        </div>
    );
};

export default Home;
