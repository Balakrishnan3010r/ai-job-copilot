"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    FileText,
    Briefcase,
    TrendingUp,
    Calendar,
    Search,
    Bell,
    Sparkles,
    ArrowRight,
    MoreVertical,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface Resume {
    id: string;
    fileName: string;
    createdAt: string;
}

interface Application {
    id: string;
    company: string;
    role: string;
    status: string;
    appliedAt: string;
}

interface Insights {
    headline: string;
    summary: string;
    tips: { title: string; description: string }[];
}

export default function DashboardOverview() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [applications, setApplications] = useState<Application[]>([]);
    const [insights, setInsights] = useState<Insights | null>(null);
    const [loading, setLoading] = useState(true);
    const [insightsLoading, setInsightsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const [resumeData, appData] = await Promise.all([
                    apiFetch("/resume"),
                    apiFetch("/applications"),
                ]);
                setResumes(resumeData.resumes || []);
                setApplications(appData.applications || []);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        load();

        apiFetch("/insights")
            .then((data) => setInsights(data.insights))
            .catch(() => setInsights(null))
            .finally(() => setInsightsLoading(false));
    }, []);

    if (error) return <div className="text-red-400">{error}</div>;

    const appliedCount = applications.length;
    const interviewCount = applications.filter((a) => a.status === "interview").length;
    const offerCount = applications.filter((a) => a.status === "offer").length;

    return (
        <div>
            {/* Header bar */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Overview</h1>
                    <p className="text-gray-400 text-sm">Your job search at a glance.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-sm text-gray-400 w-64">
                        <Search className="w-4 h-4" />
                        Search jobs, companies...
                        <span className="ml-auto text-xs text-gray-600 border border-white/10 rounded px-1.5">Ctrl K</span>
                    </div>
                    <button className="relative text-gray-400 hover:text-white">
                        <Bell className="w-5 h-5" />
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#B9FF66]" />
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {loading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <Skeleton className="h-9 w-9 rounded-lg mb-3" />
                            <Skeleton className="h-7 w-12" />
                        </div>
                    ))
                ) : (
                    <>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className="rounded-lg bg-[#B9FF66]/10 p-2">
                                    <FileText className="w-4 h-4 text-[#B9FF66]" />
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm mb-1">Resumes</p>
                            <p className="text-2xl font-bold text-white">{resumes.length}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className="rounded-lg bg-[#B9FF66]/10 p-2">
                                    <Briefcase className="w-4 h-4 text-[#B9FF66]" />
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm mb-1">Applications</p>
                            <p className="text-2xl font-bold text-white">{appliedCount}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className="rounded-lg bg-[#B9FF66]/10 p-2">
                                    <Calendar className="w-4 h-4 text-[#B9FF66]" />
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm mb-1">Interviews</p>
                            <p className="text-2xl font-bold text-white">{interviewCount}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className="rounded-lg bg-[#B9FF66]/10 p-2">
                                    <TrendingUp className="w-4 h-4 text-[#B9FF66]" />
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm mb-1">Offers</p>
                            <p className="text-2xl font-bold text-white">{offerCount}</p>
                        </div>
                    </>
                )}
            </div>

            {/* AI Insights + Recent Resumes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* AI Insights */}
                <div className="rounded-2xl border border-[#B9FF66]/30 bg-gradient-to-br from-[#B9FF66]/10 to-transparent p-6">
                    <div className="flex items-center gap-1.5 text-[#B9FF66] text-xs font-semibold uppercase tracking-wide mb-3">
                        <Sparkles className="w-3.5 h-3.5" />
                        AI Insights
                    </div>

                    {insightsLoading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                    ) : insights ? (
                        <>
                            <h2 className="text-white text-lg font-semibold mb-2">{insights.headline}</h2>
                            <p className="text-gray-400 text-sm mb-5">{insights.summary}</p>
                            <div className="space-y-3 mb-5">
                                {insights.tips.map((tip, i) => (
                                    <div key={i} className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#B9FF66] mt-2 shrink-0" />
                                        <div>
                                            <p className="text-white text-sm font-medium">{tip.title}</p>
                                            <p className="text-gray-500 text-xs">{tip.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center justify-between">
                                <Link href="/dashboard/ats">
                                    <button className="flex items-center gap-2 rounded-lg bg-[#B9FF66] text-black text-sm font-medium px-4 py-2 hover:bg-[#a6e85c] transition">
                                        <Sparkles className="w-3.5 h-3.5" />
                                        Improve My Resume
                                    </button>
                                </Link>
                                <Link href="/dashboard/ats" className="flex items-center gap-1 text-sm text-[#B9FF66] hover:underline">
                                    View Full Analysis <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </>
                    ) : (
                        <p className="text-gray-500 text-sm">Upload a resume to get AI-powered insights.</p>
                    )}
                </div>

                {/* Recent Resumes */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-white font-medium">Recent Resumes</h2>
                        <Link href="/dashboard/resumes" className="text-sm text-[#B9FF66] hover:underline">View all</Link>
                    </div>
                    {loading ? (
                        <div className="space-y-3">
                            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                        </div>
                    ) : resumes.length === 0 ? (
                        <p className="text-zinc-500 text-sm">No resumes uploaded yet.</p>
                    ) : (
                        <div className="space-y-3">
                            {resumes.slice(0, 5).map((resume) => (
                                <div key={resume.id} className="flex items-center justify-between rounded-lg bg-black/30 px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-4 h-4 text-zinc-500" />
                                        <span className="text-sm text-white">{resume.fileName}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-zinc-500">{new Date(resume.createdAt).toLocaleDateString()}</span>
                                        <MoreVertical className="w-4 h-4 text-zinc-600" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Recent Applications */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-medium">Recent Applications</h2>
                    <Link href="/dashboard/applications" className="text-sm text-[#B9FF66] hover:underline">View all</Link>
                </div>
                {loading ? (
                    <div className="space-y-3">
                        {Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : applications.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                            <Briefcase className="w-5 h-5 text-zinc-500" />
                        </div>
                        <p className="text-gray-300 text-sm mb-1">No applications tracked yet.</p>
                        <p className="text-gray-500 text-xs mb-4">Start applying and track your progress here.</p>
                        <Link href="/dashboard/applications">
                            <button className="rounded-lg border border-[#B9FF66]/40 text-[#B9FF66] text-sm px-4 py-2 hover:bg-[#B9FF66]/10 transition">
                                Browse Applications
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {applications.slice(0, 5).map((app) => (
                            <div key={app.id} className="flex items-center justify-between rounded-lg bg-black/30 px-4 py-3">
                                <div>
                                    <p className="text-sm text-white">{app.role}</p>
                                    <p className="text-xs text-zinc-500">{app.company}</p>
                                </div>
                                <span className="text-xs rounded-full bg-[#B9FF66]/10 text-[#B9FF66] px-3 py-1 capitalize">
                                    {app.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}