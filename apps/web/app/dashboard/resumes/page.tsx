"use client";

import { useEffect, useState, useRef } from "react";
import { FileText, Upload, Loader2, Trash2, Eye, Download, ChevronLeft, ChevronRight, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface Resume {
    id: string;
    fileName: string;
    createdAt: string;
    latestScore: number | null;
    skills: string[];
}

const PAGE_SIZE = 5;

export default function ResumesPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [previewResume, setPreviewResume] = useState<Resume | null>(null);
    const [previewText, setPreviewText] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const loadResumes = async () => {
        try {
            const data = await apiFetch("/resume");
            setResumes(data.resumes || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadResumes();
    }, []);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        setError("");
        try {
            const formData = new FormData();
            formData.append("resume", file);
            await apiFetch("/resume/upload", { method: "POST", body: formData });
            await loadResumes();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this resume? This cannot be undone.")) return;
        setDeletingId(id);
        try {
            await apiFetch(`/resume/${id}`, { method: "DELETE" });
            setResumes((prev) => prev.filter((r) => r.id !== id));
        } catch (err: any) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    const handleDownload = (id: string) => {
        const token = localStorage.getItem("token");
        window.open(`http://localhost:5000/api/resume/${id}/download?token=${token}`, "_blank");
    };

    const handlePreview = async (resume: Resume) => {
        setPreviewResume(resume);
        try {
            const data = await apiFetch("/resume");
            const full = data.resumes.find((r: any) => r.id === resume.id);
            setPreviewText(full?.parsedText || "No preview available.");
        } catch {
            setPreviewText("Failed to load preview.");
        }
    };

    const totalPages = Math.max(1, Math.ceil(resumes.length / PAGE_SIZE));
    const paginated = resumes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Resumes</h1>
                    <p className="text-gray-400 text-sm">Upload and manage your resumes.</p>
                </div>
                <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 rounded-lg border border-[#B9FF66]/40 text-[#B9FF66] font-medium px-5 py-2.5 hover:bg-[#B9FF66]/10 transition disabled:opacity-60"
                    style={{ boxShadow: "0 0 12px rgba(185,255,102,0.15)" }}
                >
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    {uploading ? "Uploading..." : "Upload New Resume"}
                </button>
                <input ref={fileInputRef} type="file" accept=".pdf,.docx" className="hidden" onChange={handleFileChange} />
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                    {error}
                </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                {loading ? (
                    <div className="p-6 space-y-4">
                        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
                    </div>
                ) : resumes.length === 0 ? (
                    <div className="p-10 text-center">
                        <FileText className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
                        <p className="text-zinc-400">No resumes uploaded yet.</p>
                    </div>
                ) : (
                    paginated.map((resume, idx) => (
                        <div
                            key={resume.id}
                            className={`flex items-center gap-4 px-6 py-5 ${idx !== paginated.length - 1 ? "border-b border-white/5" : ""}`}
                        >
                            <div className="rounded-lg bg-[#B9FF66]/10 p-2.5 shrink-0">
                                <FileText className="w-5 h-5 text-[#B9FF66]" />
                            </div>

                            <div className="min-w-0 w-56 shrink-0">
                                <p className="text-white text-sm font-medium truncate">{resume.fileName}</p>
                                <p className="text-xs text-zinc-500">
                                    Uploaded {new Date(resume.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                </p>
                            </div>

                            <div className="shrink-0">
                                {resume.latestScore !== null ? (
                                    <div className="rounded-lg border border-[#B9FF66]/40 px-3 py-1.5 text-center" style={{ boxShadow: "0 0 10px rgba(185,255,102,0.2)" }}>
                                        <p className="text-[#B9FF66] font-bold text-sm leading-none">{resume.latestScore}%</p>
                                        <p className="text-[#B9FF66]/70 text-[10px] leading-none mt-0.5">ATS Score</p>
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-white/10 px-3 py-1.5 text-center">
                                        <p className="text-zinc-500 text-xs">No score</p>
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 flex items-center gap-2 flex-wrap min-w-0">
                                {resume.skills.slice(0, 4).map((s) => (
                                    <span key={s} className="text-xs rounded bg-white/10 text-gray-300 px-2.5 py-1">{s}</span>
                                ))}
                                {resume.skills.length > 4 && (
                                    <span className="text-xs rounded bg-white/10 text-gray-400 px-2.5 py-1">+{resume.skills.length - 4}</span>
                                )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                                <button onClick={() => handlePreview(resume)} className="text-zinc-500 hover:text-white p-2">
                                    <Eye className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleDownload(resume.id)} className="text-zinc-500 hover:text-white p-2">
                                    <Download className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(resume.id)}
                                    disabled={deletingId === resume.id}
                                    className="text-zinc-500 hover:text-red-400 p-2 disabled:opacity-50"
                                >
                                    {deletingId === resume.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {resumes.length > 0 && (
                <div className="flex items-center justify-between mt-4">
                    <p className="text-zinc-500 text-sm">
                        Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, resumes.length)} of {resumes.length} resumes
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-white disabled:opacity-40"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setPage(i + 1)}
                                className={`w-8 h-8 rounded-lg text-sm ${page === i + 1 ? "border border-[#B9FF66] text-[#B9FF66]" : "text-zinc-400 hover:text-white"}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-white disabled:opacity-40"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {previewResume && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
                    <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 max-h-[80vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-white font-medium">{previewResume.fileName}</h2>
                            <button onClick={() => setPreviewResume(null)} className="text-zinc-500 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <pre className="text-xs text-gray-400 whitespace-pre-wrap font-mono leading-relaxed">{previewText}</pre>
                    </div>
                </div>
            )}
        </div>
    );
}