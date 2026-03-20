import Image from "next/image";

const partners = [
    { name: "IRDAI", logo: "/partners/irdai.png" },
    { name: "startupindia", logo: "/partners/dpit.png" },
    { name: "Nvidia", logo: "/partners/nvidia.png" },
    { name: "Razorpay", logo: "/partners/razorpay.png" },
    { name: "AMFI", logo: "/partners/amfi.png" },
    { name: "Wadhwani", logo: "/partners/wadhwani.png" },
];

export default function BackedBy() {
    return (
        <section className="w-full py-8 md:py-12 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="bg-[#d4eaf8] rounded-[2rem] p-8 md:p-12 shadow-sm border border-blue-100 flex flex-col items-center">
                    <h2 className="text-[#2d4b6b] font-bold text-xl md:text-2xl mb-10">
                        Backed By
                    </h2>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 w-full opacity-90">
                        {partners.map((partner) => (
                            <div key={partner.name} className="relative h-10 w-32 md:h-12 md:w-40 transform hover:scale-105 transition-transform duration-300">
                                <Image
                                    src={partner.logo}
                                    alt={partner.name}
                                    fill
                                    sizes="160px"
                                    className="object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
