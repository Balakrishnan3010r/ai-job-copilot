"use client";

import { useEffect, useState } from "react";
import { Plus, Loader2, X, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface Application {
    id: string;
    company: string;
    role: string;
    status: string;
    jobLink?: string;
    notes?: string;
    appliedAt: string;
}

const STATUS_OPTIONS = ["applied", "interview", "offer", "rejected"];

export default function ApplicationsPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [form, setForm] = useState({ company: "", role: "", status: "applied", jobLink: "" });

    const load = async () => {
        try {
            const data = await apiFetch("/applications");
            setApplications(data.applications || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            await apiFetch("/applications", {
                method: "POST",
                body: JSON.stringify(form),
            });
            setForm({ company: "", role: "", status: "applied", jobLink: "" });
            setShowModal(false);
            await load();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        try {
            await apiFetch(`/applications/${id}`, {
                method: "PUT",
                body: JSON.stringify({ status }),
            });
            await load();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this application? This cannot be undone.")) return;

        setDeletingId(id);
        setError("");

        try {
            await apiFetch(`/applications/${id}`, { method: "DELETE" });
            setApplications((prev) => prev.filter((a) => a.id !== id));
        } catch (err: any) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    const statusColor = (status: string) => {
        switch (status) {
            case "interview": return "bg-blue-500/10 text-blue-400";
            case "offer": return "bg-[#B9FF66]/10 text-[#B9FF66]";
            case "rejected": return "bg-red-500/10 text-red-400";
            default: return "bg-zinc-500/10 text-zinc-400";
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-semibold text-white mb-1">Applications</h1>
                    <p className="text-zinc-400 text-sm">Track every job you've applied to.</p>
                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium px-5 py-2.5 hover:bg-[#a6e85c] transition"
                >
                    <Plus className="w-4 h-4" />
                    Add Application
                </button>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="h-14 w-full" />
                    ))}
                </div>
            ) : applications.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
                    <p className="text-zinc-400">No applications tracked yet.</p>
                </div>
            ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10 text-left text-zinc-400">
                                <th className="px-5 py-3 font-medium">Company</th>
                                <th className="px-5 py-3 font-medium">Role</th>
                                <th className="px-5 py-3 font-medium">Applied</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app) => (
                                <tr key={app.id} className="border-b border-white/5 last:border-0">
                                    <td className="px-5 py-4 text-white">{app.company}</td>
                                    <td className="px-5 py-4 text-zinc-300">{app.role}</td>
                                    <td className="px-5 py-4 text-zinc-500">
                                        {new Date(app.appliedAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-5 py-4">
                                        <select
                                            value={app.status}
                                            onChange={(e) => handleStatusChange(app.id, e.target.value)}
                                            className={`text-xs rounded-full px-3 py-1 capitalize border-0 outline-none cursor-pointer ${statusColor(app.status)}`}
                                        >
                                            {STATUS_OPTIONS.map((s) => (
                                                <option key={s} value={s} className="bg-[#0A0A0A] text-white">
                                                    {s}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(app.id)}
                                            disabled={deletingId === app.id}
                                            className="text-zinc-500 hover:text-red-400 transition p-1 disabled:opacity-50"
                                        >
                                            {deletingId === app.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Add Application Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
                    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0A0A0A] p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-medium text-white">Add Application</h2>
                            <button onClick={() => setShowModal(false)} className="text-zinc-500 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Company</label>
                                <input
                                    name="company"
                                    required
                                    value={form.company}
                                    onChange={handleChange}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                    placeholder="e.g. Infosys"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Role</label>
                                <input
                                    name="role"
                                    required
                                    value={form.role}
                                    onChange={handleChange}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                    placeholder="e.g. Junior Software Developer"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Job Link (optional)</label>
                                <input
                                    name="jobLink"
                                    value={form.jobLink}
                                    onChange={handleChange}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                    placeholder="https://..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Status</label>
                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                >
                                    {STATUS_OPTIONS.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium py-2.5 hover:bg-[#a6e85c] transition disabled:opacity-60"
                            >
                                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                                {saving ? "Saving..." : "Add Application"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}