export default function HeroIllustration() {
    return (
        <div className="relative hidden lg:flex items-center justify-center">

            {/* Glow */}
            <div className="absolute h-96 w-96 rounded-full bg-[#B9FF66]/20 blur-3xl" />

            {/* Dashboard */}
            <div className="relative w-[360px] rounded-3xl border border-zinc-800 bg-[#111111]/90 p-6 backdrop-blur-xl shadow-[0_0_60px_rgba(185,255,102,0.15)] animate-floating transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_80px_rgba(185,255,102,0.25)]">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-zinc-400">
                            AI Score
                        </p>

                        <h2 className="mt-1 text-5xl font-bold text-[#B9FF66]">
                            96%
                        </h2>
                    </div>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B9FF66] text-xl font-bold text-black">
                        AI
                    </div>
                </div>

                {/* Resume Match */}
                <div className="mt-8">
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="text-zinc-400">
                            Resume Match
                        </span>

                        <span className="text-white">
                            92%
                        </span>
                    </div>

                    <div className="h-3 rounded-full bg-zinc-800">
                        <div className="h-3 w-[92%] rounded-full bg-[#B9FF66] transition-all duration-700 hover:w-full" />
                    </div>
                </div>

                {/* ATS */}
                <div className="mt-6">
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="text-zinc-400">
                            ATS Score
                        </span>

                        <span className="text-white">
                            89%
                        </span>
                    </div>

                    <div className="h-3 rounded-full bg-zinc-800">
                        <div className="h-3 w-[89%] rounded-full bg-[#B9FF66] transition-all duration-700 hover:w-full rounded-full bg-[#B9FF66]" />
                    </div>
                </div>

                {/* Tasks */}
                <div className="mt-8 space-y-3">

                    <div className="flex items-center justify-between rounded-xl bg-zinc-900 p-3">
                        <span className="text-zinc-300">
                            Resume Analysis
                        </span>

                        <span className="text-[#B9FF66]">
                            ✓
                        </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-zinc-900 p-3">
                        <span className="text-zinc-300">
                            Cover Letter
                        </span>

                        <span className="text-[#B9FF66]">
                            ✓
                        </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-zinc-900 p-3">
                        <span className="text-zinc-300">
                            Interview Ready
                        </span>

                        <span className="text-[#B9FF66]">
                            ✓
                        </span>
                    </div>

                </div>

            </div>

        </div>
    );
}