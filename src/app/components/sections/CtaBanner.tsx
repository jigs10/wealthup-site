export default function CtaBanner() {
    return (
        <section className="w-full py-16 px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="w-full bg-[#e3f2fd]/80 backdrop-blur-md rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between border border-blue-100/50 shadow-xl relative overflow-hidden group">
                    {/* Topographic Background Pattern SVG */}
                    <div className="absolute inset-0 opacity-[0.08] pointer-events-none -z-10 mix-blend-multiply">
                        <svg width="100%" height="100%" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0,100 C150,50 250,150 400,100 S650,50 800,100 V400 H0 Z" fill="none" stroke="#2d4b6b" strokeWidth="2" />
                            <path d="M0,150 C150,100 250,200 400,150 S650,100 800,150 V400 H0 Z" fill="none" stroke="#2d4b6b" strokeWidth="2" />
                            <path d="M0,200 C150,150 250,250 400,200 S650,150 800,200 V400 H0 Z" fill="none" stroke="#2d4b6b" strokeWidth="2" />
                            <circle cx="200" cy="150" r="80" fill="none" stroke="#2d4b6b" strokeWidth="2" opacity="0.4" />
                            <circle cx="600" cy="250" r="100" fill="none" stroke="#2d4b6b" strokeWidth="2" opacity="0.4" />
                        </svg>
                    </div>

                    <div className="flex flex-col gap-4 max-w-xl mb-12 md:mb-0 relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#2d4b6b] leading-tight">
                            Your Goals Deserve a Plan
                        </h2>
                        <p className="text-slate-500 text-lg md:text-xl">
                            Start your personalized investment roadmap in minutes.
                        </p>
                    </div>

                    <button className="relative z-10 flex items-center justify-center gap-3 bg-gradient-to-r from-[#4d94ff] to-[#2d4b6b] text-white font-bold text-lg px-10 py-5 rounded-[1.5rem] hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-xl shadow-blue-900/10">
                        Create your investment plan
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
