"use client";

import { useEffect, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Resume {
    id: string;
    fileName: string;
}

const DIFFICULTIES = ["easy", "medium", "hard"];

export default function InterviewPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [resumeId, setResumeId] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [difficulty, setDifficulty] = useState("medium");
    const [questions, setQuestions] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        apiFetch("/resume")
            .then((data) => setResumes(data.resumes || []))
            .catch((err) => setError(err.message));
    }, []);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setQuestions("");
        setLoading(true);

        try {
            const data = await apiFetch("/interview/generate", {
                method: "POST",
                body: JSON.stringify({ resumeId, jobDescription, difficulty }),
            });
            setQuestions(data.set.questions);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-semibold text-white mb-1">Interview Questions</h1>
            <p className="text-zinc-400 text-sm mb-8">
                Generate practice questions tailored to a job.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <form onSubmit={handleGenerate} className="space-y-4">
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

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">Difficulty</label>
                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                            >
                                {DIFFICULTIES.map((d) => (
                                    <option key={d} value={d} className="capitalize">{d}</option>
                                ))}
                            </select>
                        </div>

                        {error && (
                            <div className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium py-2.5 hover:bg-[#a6e85c] transition disabled:opacity-60"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            {loading ? "Generating..." : "Generate Questions"}
                        </button>
                    </form>
                </div>

                {/* Result */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    {!questions && !loading && (
                        <div className="h-full flex items-center justify-center text-zinc-500 text-sm">
                            Questions will appear here.
                        </div>
                    )}

                    {loading && (
                        <div className="h-full flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-[#B9FF66] animate-spin" />
                        </div>
                    )}

                    {questions && (
                        <div>
                            <h3 className="text-white font-medium mb-4">Practice Questions</h3>
                            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                                {questions}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}