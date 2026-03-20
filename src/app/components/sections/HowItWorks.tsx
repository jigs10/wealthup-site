import Image from "next/image";

const steps = [
    {
        title: "Define Your Goal",
        description: "Start by defining what you want to achieve whether it's buying a car, travelling, or building long-term wealth. Tell us the goal amount and timeline, and we'll create a personalized investment plan to help you get there.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <path d="M8 11h6" />
                <path d="M11 8v6" />
            </svg>
        ),
        image: "/assets/phone.png",
        progress: 1
    },
    {
        title: "Setup Your Investment Account",
        description: "Complete a simple and secure account setup with quick KYC verification. This allows you to invest seamlessly through regulated platforms and start building your portfolio.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
            </svg>
        ),
        image: null,
        progress: 2
    }
];

export default function HowItWorks() {
    return (
        <section className="w-full py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d4b6b] mb-4 text-center">
                    How it Works?
                </h2>
                <p className="text-slate-500 text-lg mb-20 text-center max-w-lg leading-relaxed">
                    India's most intelligent investment platform
                </p>

                <div className="flex flex-col gap-8 w-full max-w-6xl">
                    {steps.map((step, idx) => (
                        <div 
                            key={step.title} 
                            className="bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-blue-100/50 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 group hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-700"
                        >
                            <div className="flex-1 flex flex-col gap-8">
                                <div className="w-16 h-16 bg-[#d4eaf8] rounded-full flex items-center justify-center text-[#2d4b6b] shadow-inner">
                                    {step.icon}
                                </div>
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-3xl font-bold text-[#2d4b6b]">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                                        {step.description}
                                    </p>
                                </div>

                                <div className="flex gap-2 items-center mt-4">
                                    <div className="h-2 w-32 bg-[#2d4b6b] rounded-full" />
                                    <div className="h-2 w-8 bg-[#d4eaf8] rounded-full" />
                                    <div className="h-2 w-8 bg-[#d4eaf8] rounded-full" />
                                    <div className="h-2 w-8 bg-[#d4eaf8] rounded-full" />
                                    <div className="h-2 w-8 bg-[#d4eaf8] rounded-full" />
                                </div>
                            </div>

                            {step.image && (
                                <div className="flex-1 flex justify-center md:justify-end relative">
                                    <div className="relative w-[280px] h-[580px] group-hover:scale-[1.02] transition-transform duration-700">
                                        <Image 
                                            src={step.image} 
                                            alt={step.title} 
                                            fill 
                                            sizes="(max-width: 768px) 100vw, 280px"
                                            className="object-contain"
                                            priority
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
