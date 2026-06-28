import { Button } from "@/components/ui/button";

export default function CTA() {
    return (
        <section className="bg-black py-28">
            <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-[#111111] px-8 py-20 text-center shadow-[0_0_60px_rgba(185,255,102,0.12)]">

                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#B9FF66]">
                    GET STARTED
                </p>

                <h2 className="mt-6 text-5xl font-bold text-white">
                    Ready to Land Your Dream Job?
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
                    Analyze your resume, improve your ATS score, generate cover letters,
                    and prepare for interviews—all powered by AI.
                </p>

                <Button className="mt-10 bg-[#B9FF66] px-8 py-6 text-black hover:bg-lime-300">
                    Start Free Today
                </Button>

            </div>
        </section>
    );
}