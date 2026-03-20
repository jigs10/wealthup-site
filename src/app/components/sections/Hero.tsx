"use client";
import { useState } from "react";
import Image from "next/image";
import * as Slider from "@radix-ui/react-slider";

const goals = [
    { label: "Car", image: "/assets/car.png", emoji: null },
    { label: "Travel", image: "/assets/travel.png", emoji: null },
    { label: "Home", image: "/assets/home.png", emoji: null },
    { label: "Custom", image: null, emoji: "🎯" },
];

export default function Hero() {
    const [carPrice, setCarPrice] = useState(20);
    const [timeToBuy, setTimeToBuy] = useState(5);
    const [activeGoal, setActiveGoal] = useState("Car");

    const lumpSum = (carPrice * 0.565).toFixed(1);
    const monthlySIP = Math.round(carPrice * 1.2);

    return (
        <section className="w-full px-8 md:px-16 py-12">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-12">

                {/* Left Side */}
                <div className="flex flex-col gap-6 lg:w-1/2">
                    {/* Trusted badge */}
                    <div className="flex items-center gap-3 bg-white/40 backdrop-blur-md rounded-full px-1.5 py-1.5 w-fit">
                        <div className="flex items-center gap-2 bg-slate-50/80 rounded-full px-2 py-1 shadow-sm">
                            <div className="flex -space-x-2">
                                <div className="w-5 h-5 rounded-full border border-white overflow-hidden shadow-sm">
                                    <Image src="/assets/person1.png" alt="" width={20} height={20} className="object-cover w-full h-full" />
                                </div>
                                <div className="w-5 h-5 rounded-full border border-white overflow-hidden shadow-sm">
                                    <Image src="/assets/person2.png" alt="" width={20} height={20} className="object-cover w-full h-full" />
                                </div>
                                <div className="w-5 h-5 rounded-full border border-white overflow-hidden shadow-sm">
                                    <Image src="/assets/person3.png" alt="" width={20} height={20} className="object-cover w-full h-full" />
                                </div>
                            </div>
                            <span className="text-slate-400 text-[10px] font-medium italic">Trusted by over 2,000 users</span>
                        </div>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-800">
                        Plan your life goals.{" "}
                        <span className="text-blue-600">We'll plan the investments.</span>
                    </h1>

                    {/* Subtext */}
                    <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                        WealthUp helps you achieve goals through personalised goal based investing.
                    </p>

                    {/* Goal Cards Grid */}
                    <div className="grid grid-cols-2 gap-4 max-w-sm mt-8">
                        {goals.map((goal) => (
                            <button
                                key={goal.label}
                                onClick={() => setActiveGoal(goal.label)}
                                className={`flex items-center gap-4 px-5 py-4 rounded-3xl border transition-all duration-300 backdrop-blur-md shadow-sm hover:shadow-lg ${activeGoal === goal.label
                                    ? "bg-blue-100/70 border-blue-400 ring-1 ring-blue-300 shadow-blue-200/50"
                                    : "bg-[#e2f1fa]/60 border-[#d4e6f1]/80 hover:bg-[#eaf4fb]"
                                    }`}
                            >
                                {goal.image ? (
                                    <div className="w-16 h-16 flex-shrink-0">
                                        <Image
                                            src={goal.image}
                                            alt={goal.label}
                                            width={64}
                                            height={64}
                                            className="object-contain w-full h-full"
                                        />
                                    </div>
                                ) : (
                                    <span className="text-4xl w-16 h-16 flex items-center justify-center flex-shrink-0">
                                        {goal.emoji}
                                    </span>
                                )}
                                <span className="text-slate-700 font-bold text-lg">{goal.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side — relative so car can anchor to bottom */}
                <div className="lg:w-1/2 flex flex-col w-full relative">
                    {/* Calculator Card */}
                    <div className="w-full bg-[#e2f1fc]/80 backdrop-blur-md border border-[#c8e2f5] rounded-[2rem] p-8 shadow-xl shadow-blue-500/5">
                        <h2 className="text-center text-slate-700 font-semibold text-lg mb-8">
                            Buy a car
                        </h2>

                        <div className="flex gap-6">
                            {/* Sliders */}
                            <div className="flex-1 flex flex-col gap-6">
                                {/* Car Price Slider */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-slate-500 text-sm">Car price</span>
                                        <span className="text-slate-700 font-semibold text-sm">₹ {carPrice}L</span>
                                    </div>
                                    <Slider.Root
                                        className="relative flex items-center select-none touch-none w-full h-5"
                                        max={100}
                                        min={5}
                                        step={1}
                                        value={[carPrice]}
                                        onValueChange={(vals) => setCarPrice(vals[0])}
                                    >
                                        <Slider.Track className="bg-slate-200 relative grow rounded-full h-1.5 overflow-hidden">
                                            <Slider.Range className="absolute bg-blue-600 h-full rounded-full" />
                                        </Slider.Track>
                                        <Slider.Thumb
                                            className="block w-5 h-5 bg-blue-600 border-4 border-white shadow-lg rounded-full hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all cursor-grab active:cursor-grabbing"
                                            aria-label="Car Price"
                                        />
                                    </Slider.Root>
                                    <div className="flex justify-between mt-1 px-0.5">
                                        <span className="text-slate-400 text-[11px] font-medium">₹ 5L</span>
                                        <span className="text-slate-400 text-[11px] font-medium">₹ 1cr</span>
                                    </div>
                                </div>

                                {/* Time to Buy Slider */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-slate-500 text-sm">Time to buy</span>
                                        <span className="text-slate-700 font-semibold text-sm">{timeToBuy} years</span>
                                    </div>
                                    <Slider.Root
                                        className="relative flex items-center select-none touch-none w-full h-5"
                                        max={30}
                                        min={1}
                                        step={1}
                                        value={[timeToBuy]}
                                        onValueChange={(vals) => setTimeToBuy(vals[0])}
                                    >
                                        <Slider.Track className="bg-slate-200 relative grow rounded-full h-1.5 overflow-hidden">
                                            <Slider.Range className="absolute bg-blue-600 h-full rounded-full" />
                                        </Slider.Track>
                                        <Slider.Thumb
                                            className="block w-5 h-5 bg-blue-600 border-4 border-white shadow-lg rounded-full hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all cursor-grab active:cursor-grabbing"
                                            aria-label="Time to buy"
                                        />
                                    </Slider.Root>
                                    <div className="flex justify-between mt-1 px-0.5">
                                        <span className="text-slate-400 text-[11px] font-medium">1 yr</span>
                                        <span className="text-slate-400 text-[11px] font-medium">30 yrs</span>
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <button className="w-full py-4 mt-2 rounded-full border border-[#c8e2f5] bg-white text-slate-700 font-bold text-sm hover:bg-blue-50/50 hover:border-blue-300 transition-all duration-300 flex items-center justify-center gap-3 shadow-sm">
                                    Let's get your car 🚗
                                </button>
                            </div>

                            {/* Result Cards */}
                            <div className="flex flex-col gap-4 justify-center min-w-[150px]">
                                <div className="bg-white/95 rounded-2xl p-5 text-center shadow-lg border border-blue-100/50">
                                    <p className="text-slate-400 text-[10px] font-semibold mb-1 uppercase tracking-wider">Lump Sum</p>
                                    <p className="text-slate-800 font-extrabold text-2xl">₹ {lumpSum}L</p>
                                </div>
                                <div className="flex items-center justify-center">
                                    <span className="text-slate-400 text-[10px] font-bold">OR</span>
                                </div>
                                <div className="bg-white/95 rounded-2xl p-5 text-center shadow-lg border border-blue-100/50">
                                    <p className="text-slate-400 text-[10px] font-semibold mb-1 uppercase tracking-wider">Monthly SIP</p>
                                    <p className="text-slate-800 font-extrabold text-2xl">₹ {monthlySIP}k</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Car Image — sits flush below card, no extra space */}
                    {/* Car Image */}
                    <div className="relative w-full flex justify-end">
                        <div className="relative w-full h-[450px] flex justify-center items-end">
                            <Image
                                src="/assets/car.png"
                                alt="Car"
                                width={600}
                                height={600}
                                className="object-contain object-right-bottom select-none pointer-events-none"
                                priority
                            />
                            {/* Ground shadow */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3 bg-slate-900/20 blur-xl rounded-full" />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}