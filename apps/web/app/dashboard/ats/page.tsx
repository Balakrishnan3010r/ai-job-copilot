"use client";

import { useEffect, useState } from "react";
import {
    Loader2,
    Sparkles,
    History,
    X,
    CheckCircle2,
    Building2,
    BarChart3,
    Star,
    Lightbulb,
    AlertTriangle,
    TrendingUp,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Resume {
    id: string;
    fileName: string;
    parsedText?: string;
    fileUrl?: string; // Added to point to the actual file (e.g., PDF) path
}

interface FeedbackItem {
    type: "success" | "info" | "skill" | "certification" | "improvement" | "warning";
    title: string;
    description: string;
}

interface Completeness {
    languages: number;
    workExperience: number;
    education: number;
    skills: number;
}

interface AtsAnalysis {
    id: string;
    score: number;
    status: string;
    wordCount: number;
    completeness: Completeness;
    feedbackItems: FeedbackItem[];
    proTip: string;
    createdAt: string;
}

const ICON_MAP: Record<FeedbackItem["type"], { icon: any; bg: string; color: string }> = {
    success: { icon: CheckCircle2, bg: "bg-green-500/15", color: "text-green-400" },
    info: { icon: Building2, bg: "bg-purple-500/15", color: "text-purple-400" },
    skill: { icon: BarChart3, bg: "bg-blue-500/15", color: "text-blue-400" },
    certification: { icon: Star, bg: "bg-orange-500/15", color: "text-orange-400" },
    improvement: { icon: Lightbulb, bg: "bg-yellow-500/15", color: "text-yellow-400" },
    warning: { icon: AlertTriangle, bg: "bg-red-500/15", color: "text-red-400" },
};

function ScoreGauge({ score }: { score: number }) {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    // 1. Determine the color and glow based on the score
    let color = "#EF4444"; // Red for low scores (< 50)
    let shadowColor = "rgba(239, 68, 68, 0.6)";

    if (score >= 75) {
        color = "#B9FF66"; // Green for high scores
        shadowColor = "rgba(185, 255, 102, 0.6)";
    } else if (score >= 50) {
        color = "#FBBF24"; // Yellow/Amber for medium scores
        shadowColor = "rgba(251, 191, 36, 0.6)";
    }

    return (
        <div className="relative w-48 h-48 mx-auto">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                {/* Background track circle */}
                <circle cx="100" cy="100" r={radius} fill="none" stroke="#27272a" strokeWidth="14" />

                {/* Dynamic colored progress circle */}
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="14"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 8px ${shadowColor})`, transition: "stroke-dashoffset 1s ease-in-out, stroke 0.5s ease" }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-gray-400 text-sm">Overall</span>
                <span className="text-5xl font-bold text-white">{score}</span>
                <span className="text-gray-500 text-sm">/100</span>
            </div>
        </div>
    );
}

function CompletenessBar({ label, value }: { label: string; value: number }) {
    return (
        <div>
            <div className="flex items-center justify-between mb-1.5">
                <span className="text-gray-300 text-sm">{label}</span>
                <span className="text-[#B9FF66] text-sm font-medium">{value}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                    className="h-full rounded-full bg-[#B9FF66]"
                    style={{ width: `${value}%`, boxShadow: "0 0 8px rgba(185,255,102,0.6)" }}
                />
            </div>
        </div>
    );
}

export default function AtsPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [resumeId, setResumeId] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState<AtsAnalysis | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showHistory, setShowHistory] = useState(false);
    const [history, setHistory] = useState<AtsAnalysis[]>([]);
    const [historyLoading, setHistoryLoading] = useState(false);

    // Dynamic state matching line
    const selectedResume = resumes.find((r) => r.id === resumeId);

    useEffect(() => {
        apiFetch("/resume")
            .then((data) => setResumes(data.resumes || []))
            .catch((err) => setError(err.message));
    }, []);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setResult(null);
        setLoading(true);

        try {
            const data = await apiFetch("/ats/analyze", {
                method: "POST",
                body: JSON.stringify({ resumeId, jobDescription }),
            });
            setResult(data.analysis);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const openHistory = async () => {
        if (!resumeId) {
            setError("Select a resume first to view its history.");
            return;
        }
        setShowHistory(true);
        setHistoryLoading(true);
        try {
            const data = await apiFetch(`/ats/history/${resumeId}`);
            setHistory(data.analyses || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setHistoryLoading(false);
        }
    };

    const wordCountPercent = result ? Math.min((result.wordCount / 1000) * 100, 100) : 0;

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">ATS Score Analysis</h1>
                    <p className="text-gray-400 text-sm">Compare your resume against a job description.</p>
                </div>
                <button
                    onClick={openHistory}
                    className="flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/5 transition"
                >
                    <History className="w-4 h-4" />
                    Analysis History
                </button>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* LEFT COLUMN */}
                <div className="space-y-6">
                    {/* Input card */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <form onSubmit={handleAnalyze} className="space-y-4">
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
                                    rows={6}
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50 resize-none"
                                    placeholder="Paste the job description here..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium py-2.5 hover:bg-[#a6e85c] transition disabled:opacity-60"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                {loading ? "Analyzing..." : "Analyze"}
                            </button>
                        </form>
                    </div>

                    {/* Resume Preview card */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-5 bg-[#B9FF66] rounded-full" />
                                <h2 className="text-white font-medium">
                                    {selectedResume ? selectedResume.fileName : "Resume Preview"}
                                </h2>
                            </div>
                            {result && (
                                <span className="flex items-center gap-1.5 text-xs text-[#B9FF66]">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Analysis Complete
                                </span>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* PDF inline preview */}
                            <div className="rounded-xl bg-white border border-white/5 h-64 overflow-hidden">
                                {selectedResume && selectedResume.fileName.toLowerCase().endsWith(".pdf") ? (
                                    <iframe
                                        src={`http://localhost:5000/api/resume/${selectedResume.id}/view?token=${localStorage.getItem("token")}#toolbar=0`}
                                        className="w-full h-full border-0"
                                        title="Resume preview"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full bg-black/30">
                                        <p className="text-gray-500 text-xs px-4 text-center">
                                            {selectedResume ? "Preview only available for PDF files." : "Select a resume to preview."}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Completeness bars */}
                            <div className="space-y-4">
                                <h3 className="text-gray-300 text-sm font-medium mb-2">Completeness</h3>
                                {result ? (
                                    <>
                                        <CompletenessBar label="Languages" value={result.completeness.languages} />
                                        <CompletenessBar label="Work Experience" value={result.completeness.workExperience} />
                                        <CompletenessBar label="Education" value={result.completeness.education} />
                                        <CompletenessBar label="Skills" value={result.completeness.skills} />
                                    </>
                                ) : (
                                    <p className="text-zinc-500 text-sm">Run an analysis to see completeness.</p>
                                )}

                                {result && (
                                    <div className="mt-4 rounded-xl border border-[#B9FF66]/30 bg-[#B9FF66]/5 p-3">
                                        <div className="flex items-center gap-2 text-[#B9FF66] text-xs font-medium mb-1">
                                            <Sparkles className="w-3.5 h-3.5" />
                                            Pro Tip
                                        </div>
                                        <p className="text-gray-300 text-xs leading-relaxed">{result.proTip}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-6">
                    {loading && (
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-[#B9FF66] animate-spin" />
                        </div>
                    )}

                    {!result && !loading && (
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 flex items-center justify-center text-zinc-500 text-sm h-full min-h-[250px]">
                            Results will appear here.
                        </div>
                    )}

                    {result && (
                        <>
                            {/* Score + status + word count card */}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                <h2 className="text-white font-medium mb-4">Overall ATS Score</h2>
                                <div className="flex flex-col sm:flex-row items-center gap-6">
                                    <ScoreGauge score={result.score} />
                                    <div className="flex-1 rounded-xl border border-[#B9FF66]/30 bg-[#B9FF66]/5 p-4 w-full">
                                        <div className="flex items-center gap-1.5 text-[#B9FF66] text-sm font-medium mb-1">
                                            <TrendingUp className="w-4 h-4" />
                                            {result.status}
                                        </div>
                                        <p className="text-gray-400 text-xs">
                                            Your resume is well optimized for this job.
                                        </p>
                                    </div>
                                </div>

                                {/* Word count slider */}
                                <div className="mt-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-gray-400 text-xs">Word Count</span>
                                    </div>
                                    <div className="relative h-2 rounded-full bg-white/10 mt-8">
                                        <div
                                            className="absolute h-full bg-[#B9FF66]/40 rounded-full"
                                            style={{ left: "65%", width: "10%" }}
                                        />
                                        <div
                                            className="absolute -top-8 -translate-x-1/2 text-xs bg-[#B9FF66] text-black rounded px-2 py-0.5 font-medium whitespace-nowrap"
                                            style={{ left: `${wordCountPercent}%` }}
                                        >
                                            {result.wordCount} words
                                            <div
                                                className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#B9FF66]"
                                            />
                                        </div>
                                        <div
                                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#B9FF66] border-2 border-[#0A0A0A]"
                                            style={{ left: `${wordCountPercent}%`, boxShadow: "0 0 8px rgba(185,255,102,0.8)" }}
                                        />
                                    </div>
                                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                                        <span>0 words</span>
                                        <span>650</span>
                                        <span>750</span>
                                        <span>1000 words</span>
                                    </div>
                                    <p className="text-[10px] text-gray-500 mt-1">Ideal range: 650-750 words</p>
                                </div>
                            </div>

                            {/* Feedback grid */}
                            <div>
                                <h2 className="text-white font-medium mb-3">Feedback Summary</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {result.feedbackItems.map((item, i) => {
                                        const { icon: Icon, bg, color } = ICON_MAP[item.type];
                                        return (
                                            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4">
                                                <div className="flex items-start gap-3">
                                                    <div className={`rounded-full ${bg} p-2 shrink-0`}>
                                                        <Icon className={`w-4 h-4 ${color}`} />
                                                    </div>
                                                    <div>
                                                        <p className="text-white text-sm font-medium mb-1">{item.title}</p>
                                                        <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Pro tip bottom banner */}
                            <div className="rounded-2xl border border-[#B9FF66]/40 bg-[#B9FF66]/5 p-5 flex items-center justify-between">
                                <div className="flex items-start gap-3">
                                    <Star className="w-5 h-5 text-[#B9FF66] shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-[#B9FF66] text-sm font-medium mb-1">Pro Tip</p>
                                        <p className="text-gray-300 text-sm leading-relaxed">{result.proTip}</p>
                                    </div>
                                </div>
                                <TrendingUp className="w-6 h-6 text-[#B9FF66] shrink-0" />
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* History Modal */}
            {showHistory && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
                    <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 max-h-[80vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-medium text-white">Analysis History</h2>
                            <button onClick={() => setShowHistory(false)} className="text-zinc-500 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {historyLoading ? (
                            <div className="flex justify-center py-10">
                                <Loader2 className="w-6 h-6 text-[#B9FF66] animate-spin" />
                            </div>
                        ) : history.length === 0 ? (
                            <p className="text-zinc-500 text-sm text-center py-6">No past analyses for this resume.</p>
                        ) : (
                            <div className="space-y-3">
                                {history.map((h) => (
                                    <div key={h.id} className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center justify-between">
                                        <div>
                                            <p className="text-white text-sm font-medium">{h.status}</p>
                                            <p className="text-gray-500 text-xs">{new Date(h.createdAt).toLocaleString()}</p>
                                        </div>
                                        <span className="text-2xl font-bold text-[#B9FF66]">{h.score}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}