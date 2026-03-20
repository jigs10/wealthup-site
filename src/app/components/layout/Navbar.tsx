export default function Navbar() {
    return (
        <nav className="w-full px-8 md:px-16 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                    <span className="text-slate-600 text-xl font-semibold tracking-tight">
                        wealthup
                    </span>
                </div>

                {/* Login Button */}
                <button className="px-6 py-2 rounded-full border border-slate-300 bg-white/60 text-slate-700 text-sm font-medium hover:bg-white/90 transition-all duration-200 backdrop-blur-sm shadow-sm">
                    Login
                </button>
            </div>
        </nav>
    );
}