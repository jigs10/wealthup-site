const features = [
    { title: "Handpicked Investments" },
    { title: "Capitalizing on Opportunities" },
    { title: "Optimized for Tax Efficiency" },
];

export default function WhyWealthUp() {
    return (
        <section className="w-full py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d4b6b] mb-4 text-center">
                    Why Your Wealth Grows Faster With WealthUp
                </h2>
                <p className="text-slate-500 text-lg mb-20 text-center max-w-xl leading-relaxed">
                    A smarter investment approach combining expert-curated opportunities, dynamic portfolio adjustments, and tax-efficient strategies.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                    {features.map((feature, idx) => (
                        <div 
                            key={feature.title} 
                            className="relative bg-gradient-to-b from-[#d4eaf8] to-[#eaf6fd] rounded-[2.5rem] h-64 md:h-80 border border-blue-100/50 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group"
                        >
                            {/* Dark Header Tab */}
                            <div className="absolute top-4 left-4 right-4 bg-[#5c7da2] rounded-3xl p-6 shadow-lg shadow-blue-900/10 transition-transform duration-500 group-hover:scale-[1.02]">
                                <h3 className="text-white font-bold text-xl md:text-2xl text-center leading-tight">
                                    {feature.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
