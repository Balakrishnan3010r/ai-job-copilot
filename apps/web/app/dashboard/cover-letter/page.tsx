"use client";

import { useEffect, useState } from "react";
import {
    Loader2,
    Sparkles,
    X,
    Copy,
    Download,
    RefreshCw,
    CheckCircle2,
    Circle,
    Star,
    BarChart3,
    Zap,
    MessageSquare,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Resume {
    id: string;
    fileName: string;
}

interface ChecklistItem {
    label: string;
    passed: boolean;
}

interface ContentBreakdownItem {
    title: string;
    description: string;
    rating: "Excellent" | "Good" | "Needs Work";
}

interface CoverLetter {
    id: string;
    content: string;
    strengthScore: number;
    toneConfidence: number;
    checklist: ChecklistItem[];
    contentBreakdown: ContentBreakdownItem[];
}

const TONES = ["Professional & Confident", "Formal", "Casual", "Enthusiastic"];

function Gauge({ value, size = 96 }: { value: number; size?: number }) {
    const radius = (size - 14) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;
    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
                <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#27272a" strokeWidth="8" />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#B9FF66"
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 6px rgba(185,255,102,0.6))" }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">{value}</span>
                <span className="text-[10px] text-gray-500">/100</span>
            </div>
        </div>
    );
}

const ratingColor = (r: string) =>
    r === "Excellent" ? "text-[#B9FF66]" : r === "Good" ? "text-yellow-400" : "text-orange-400";

export default function CoverLetterPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [resumeId, setResumeId] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [tone, setTone] = useState(TONES[0]);
    const [skills, setSkills] = useState<string[]>([]);
    const [skillInput, setSkillInput] = useState("");
    const [letter, setLetter] = useState<CoverLetter | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        apiFetch("/resume")
            .then((data) => setResumes(data.resumes || []))
            .catch((err) => setError(err.message));
    }, []);

    const addSkill = () => {
        const s = skillInput.trim();
        if (s && !skills.includes(s)) setSkills([...skills, s]);
        setSkillInput("");
    };

    const removeSkill = (s: string) => setSkills(skills.filter((sk) => sk !== s));

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLetter(null);
        setLoading(true);
        try {
            const data = await apiFetch("/cover-letter/generate", {
                method: "POST",
                body: JSON.stringify({ resumeId, jobDescription, companyName, tone, skills }),
            });
            setLetter(data.letter);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (!letter) return;
        navigator.clipboard.writeText(letter.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        if (!letter) return;
        const blob = new Blob([letter.content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cover-letter.txt";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-1">Cover Letter Generator</h1>
                <p className="text-gray-400 text-sm">Craft a personalized cover letter that gets you noticed.</p>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* LEFT: Form */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <form onSubmit={handleGenerate} className="space-y-5">
                        <div>
                            <label className="block text-sm text-gray-300 mb-1">Resume</label>
                            <select
                                required
                                value={resumeId}
                                onChange={(e) => setResumeId(e.target.value)}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                            >
                                <option value="">Select a resume</option>
                                {resumes.map((r) => (
                                    <option key={r.id} value={r.id}>{r.fileName}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">Job Description</label>
                            <textarea
                                required
                                rows={5}
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50 resize-none"
                                placeholder="Paste the job description here..."
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Company Name</label>
                                <input
                                    required
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                    placeholder="e.g. Larry Bear"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Tone of Letter</label>
                                <select
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                >
                                    {TONES.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">Key Skills to Highlight</label>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {skills.map((s) => (
                                    <span key={s} className="flex items-center gap-1.5 rounded-full bg-white/10 text-gray-200 text-xs px-3 py-1.5">
                                        {s}
                                        <button type="button" onClick={() => removeSkill(s)} className="hover:text-red-400">
                                            <X className="w-3 h-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                                    className="flex-1 rounded-lg bg-black/40 border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                    placeholder="Add a skill and press Enter"
                                />
                                <button
                                    type="button"
                                    onClick={addSkill}
                                    className="rounded-lg border border-white/15 px-3 text-sm text-white hover:bg-white/5"
                                >
                                    + Add
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium py-2.5 hover:bg-[#a6e85c] transition disabled:opacity-60"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            {loading ? "Generating..." : "Generate Cover Letter"}
                        </button>
                    </form>
                </div>

                {/* RIGHT: Result */}
                <div className="space-y-6">
                    {!letter && !loading && (
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 flex items-center justify-center text-zinc-500 text-sm h-full">
                            Your cover letter will appear here.
                        </div>
                    )}

                    {loading && (
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-[#B9FF66] animate-spin" />
                        </div>
                    )}

                    {letter && (
                        <>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-white font-medium">Your Generated Cover Letter</h2>
                                    <div className="flex items-center gap-2">
                                        <button onClick={handleDownload} className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white border border-white/15 rounded-lg px-3 py-1.5">
                                            <Download className="w-3.5 h-3.5" /> Download
                                        </button>
                                        <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white border border-white/15 rounded-lg px-3 py-1.5">
                                            <Copy className="w-3.5 h-3.5" /> {copied ? "Copied" : "Copy"}
                                        </button>
                                    </div>
                                </div>
                                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line max-h-80 overflow-y-auto">
                                    {letter.content}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex items-center gap-4">
                                    <Gauge value={letter.strengthScore} />
                                    <div>
                                        <p className="text-white text-sm font-medium">Letter Strength</p>
                                        <p className="text-[#B9FF66] text-xs mt-1">Excellent Match</p>
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex items-center gap-4">
                                    <Gauge value={letter.toneConfidence} />
                                    <div>
                                        <p className="text-white text-sm font-medium">Tone Confidence</p>
                                        <p className="text-[#B9FF66] text-xs mt-1">{tone}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                <h3 className="text-white font-medium mb-3 text-sm">Checklist</h3>
                                <div className="space-y-2">
                                    {letter.checklist.map((c, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm">
                                            {c.passed ? (
                                                <CheckCircle2 className="w-4 h-4 text-[#B9FF66]" />
                                            ) : (
                                                <Circle className="w-4 h-4 text-gray-500" />
                                            )}
                                            <span className={c.passed ? "text-gray-200" : "text-gray-500"}>{c.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-white font-medium mb-3 text-sm">Content Breakdown</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {letter.contentBreakdown.map((b, i) => (
                                        <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4">
                                            <p className="text-white text-sm font-medium mb-1">{b.title}</p>
                                            <p className="text-gray-400 text-xs leading-relaxed mb-2">{b.description}</p>
                                            <span className={`text-xs font-medium ${ratingColor(b.rating)}`}>{b.rating}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}