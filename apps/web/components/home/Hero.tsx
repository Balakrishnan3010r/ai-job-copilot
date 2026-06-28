"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload } from "lucide-react";
import { savePendingResume } from "@/lib/pendingResume";
import HeroIllustration from "./HeroIllustration";
import { Button } from "@/components/ui/button";

export default function Hero() {
    const router = useRouter();
    const [dragOver, setDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        await savePendingResume(file);
        router.push("/register");
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    return (
        <section className="bg-[#0A0A0A]">
            <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-16 px-6 py-20 lg:flex-row">

                {/* Left Side */}
                <div className="max-w-2xl">

                    <span className="inline-block rounded-full border border-[#B9FF66]/30 bg-[#B9FF66]/10 px-4 py-2 text-sm font-medium text-[#B9FF66]">
                        🚀 AI Powered Career Assistant
                    </span>

                    <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-7xl">
                        Land Your Dream Job
                        <br />
                        <span className="text-[#B9FF66]">
                            Faster with AI.
                        </span>
                    </h1>

                    <p className="mt-8 text-lg leading-8 text-gray-300">
                        Analyze resumes, improve ATS score, generate cover letters,
                        prepare for interviews, and track every job application —
                        all in one intelligent platform.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">

                        <Link href="/register">
                            <Button className="h-14 rounded-xl bg-[#B9FF66] px-8 text-black transition-all duration-300 hover:scale-105 hover:bg-lime-300">
                                Get Started
                            </Button>
                        </Link>

                        <Button
                            variant="outline"
                            className="h-14 rounded-xl border-zinc-700 bg-transparent px-8 text-white hover:bg-zinc-900"
                        >
                            Watch Demo
                        </Button>

                    </div>

                    {/* Drop Resume Box */}
                    <div
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`mt-8 cursor-pointer rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${dragOver ? "border-[#B9FF66] bg-[#B9FF66]/5" : "border-zinc-700 hover:border-zinc-500"
                            }`}
                    >
                        <Upload className="w-8 h-8 text-[#B9FF66] mx-auto mb-3" />
                        <p className="text-gray-200 text-base">
                            Drop your resume here or <span className="text-[#B9FF66] underline">choose a file</span>
                        </p>
                        <p className="text-zinc-500 text-sm mt-1">PDF or DOCX, max 5MB</p>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.docx"
                            className="hidden"
                            onChange={handleFileSelect}
                        />
                    </div>

                    {/* Stats */}
                    <div className="mt-12 rounded-2xl bg-white/5 border border-white/10 p-6">
                        <div className="grid grid-cols-3 gap-8">

                            <div>
                                <h3 className="text-3xl font-bold text-[#B9FF66]">
                                    10K+
                                </h3>
                                <p className="text-gray-400 text-sm mt-1">
                                    Resumes Analyzed
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-[#B9FF66]">
                                    95%
                                </h3>
                                <p className="text-gray-400 text-sm mt-1">
                                    ATS Improvement
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-[#B9FF66]">
                                    24/7
                                </h3>
                                <p className="text-gray-400 text-sm mt-1">
                                    AI Assistance
                                </p>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Right Side */}
                <div className="relative">
                    <div className="absolute -inset-10 rounded-full bg-[#B9FF66]/20 blur-3xl" />
                    <div className="relative">
                        <HeroIllustration />
                    </div>
                </div>

            </div>
        </section>
    );
}