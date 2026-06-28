export default function AuthIllustration() {
    return (
        <div className="hidden lg:flex flex-1 items-center justify-center bg-[#0F1410] relative overflow-hidden">
            <div className="absolute -inset-20 rounded-full bg-[#B9FF66]/10 blur-3xl" />
            <div className="relative z-10 max-w-md px-10 text-center">
                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B9FF66]/10 border border-[#B9FF66]/30">
                    <span className="text-4xl">🚀</span>
                </div>
                <h2 className="text-2xl font-semibold text-white mb-3">
                    Land your dream job, faster.
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    AI-powered resume analysis, ATS scoring, cover letters, and interview prep — all in one place.
                </p>

                <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                        <span className="text-[#B9FF66] text-sm font-medium">Resume Match</span>
                        <span className="ml-auto text-[#B9FF66] font-bold">92%</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                        <span className="text-[#B9FF66] text-sm font-medium">ATS Score</span>
                        <span className="ml-auto text-[#B9FF66] font-bold">89%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}