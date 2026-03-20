const items = [
    {
        title: "Mutual Funds",
        description: "Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns.",
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
            </svg>
        ),
        bgColor: "bg-[#42668e]",
        textColor: "text-white",
        subtitleColor: "text-slate-200",
        active: true
    },
    {
        title: "Bonds",
        description: "Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow.",
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        bgColor: "bg-[#d4eaf8]",
        textColor: "text-[#2d4b6b]",
        subtitleColor: "text-slate-500",
        active: false
    },
    {
        title: "Invoice Discounting",
        description: "Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions.",
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        ),
        bgColor: "bg-[#d4eaf8]",
        textColor: "text-[#2d4b6b]",
        subtitleColor: "text-slate-500",
        active: false
    }
];

export default function GrowWealth() {
    return (
        <section className="w-full py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d4b6b] mb-4 text-center">
                    Multiple ways to grow your wealth
                </h2>
                <p className="text-slate-500 text-lg mb-20 text-center max-w-lg">
                    Diversified investment options selected and optimized by WealthUp.
                </p>

                {/* Isometric Cards Decorations */}
                <div className="flex justify-center gap-8 md:gap-16 mb-24 w-full relative">
                    {/* Mutual Funds Isometric */}
                    <div className="relative w-40 h-24 md:w-56 md:h-32 transform -skew-x-12 -rotate-12 group transition-all duration-700 hover:scale-110 hover:-rotate-6">
                        <div className="absolute inset-0 bg-[#42668e] rounded-3xl shadow-2xl border border-white/20 flex flex-col items-center justify-center p-4">
                            <div className="bg-white/10 p-2 rounded-full mb-2">
                                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                    <polyline points="16 7 22 7 22 13" />
                                </svg>
                            </div>
                            <span className="text-white font-bold text-sm text-center">Mutual Funds</span>
                        </div>
                    </div>

                    {/* Bonds Isometric */}
                    <div className="relative w-40 h-24 md:w-56 md:h-32 transform -skew-x-12 -rotate-12 translate-y-6 md:translate-y-8 group transition-all duration-700 hover:scale-110 hover:-rotate-6">
                        <div className="absolute inset-0 bg-[#f0f9ff]/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-blue-200 flex flex-col items-center justify-center p-4">
                            <div className="bg-blue-100 p-2 rounded-full mb-2">
                                <svg className="w-6 h-6 text-[#2d4b6b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                </svg>
                            </div>
                            <span className="text-[#2d4b6b] font-bold text-sm text-center">Bonds</span>
                        </div>
                    </div>

                    {/* Invoice Discounting Isometric */}
                    <div className="relative w-40 h-24 md:w-56 md:h-32 transform -skew-x-12 -rotate-12 translate-y-4 group transition-all duration-700 hover:scale-110 hover:-rotate-6">
                        <div className="absolute inset-0 bg-[#f0f9ff]/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-blue-200 flex flex-col items-center justify-center p-4">
                            <div className="bg-blue-100 p-2 rounded-full mb-2">
                                <svg className="w-6 h-6 text-[#2d4b6b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                </svg>
                            </div>
                            <span className="text-[#2d4b6b] font-bold text-sm text-center tracking-tighter">Invoice Discounting</span>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-7xl overflow-hidden rounded-[2.5rem] shadow-xl border border-blue-50">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {items.map((item, idx) => (
                            <div 
                                key={item.title} 
                                className={`p-10 md:p-14 flex flex-col gap-8 transition-all duration-500 relative ${item.bgColor}`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-4 rounded-full ${idx === 0 ? "bg-white/10 text-white" : "bg-white/60 text-[#2d4b6b]"} shadow-sm`}>
                                        {item.icon}
                                    </div>
                                    <h3 className={`font-bold text-2xl ${item.textColor}`}>{item.title}</h3>
                                </div>
                                <p className={`text-base md:text-lg leading-relaxed ${item.subtitleColor}`}>
                                    {item.description}
                                </p>
                                
                                {/* Vertical divider for larger screens */}
                                {idx < 2 && (
                                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-slate-200/50" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
