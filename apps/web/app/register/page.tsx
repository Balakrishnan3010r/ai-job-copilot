"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { getPendingResume, clearPendingResume } from "@/lib/pendingResume";
import Authillustration from "@/components/auth/Authillustration";

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await apiFetch("/auth/register", {
                method: "POST",
                body: JSON.stringify(form),
            });

            const loginData = await apiFetch("/auth/login", {
                method: "POST",
                body: JSON.stringify({ email: form.email, password: form.password }),
            });
            localStorage.setItem("token", loginData.token);

            const pendingFile = getPendingResume();
            if (pendingFile) {
                const formData = new FormData();
                formData.append("resume", pendingFile);
                await apiFetch("/resume/upload", {
                    method: "POST",
                    body: formData,
                });
                clearPendingResume();
            }

            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex">
            {/* Left: Form */}
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <h1 className="text-2xl font-semibold text-white mb-1">
                        Create your account
                    </h1>
                    <p className="text-gray-300 text-sm mb-6">
                        Start building your job search copilot.
                    </p>

                    {error && (
                        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2">
                            {error}
                        </div>
                    )}

                    {/* Google Login */}
                    <button
                        type="button"
                        onClick={() => {
                            window.location.href = "http://localhost:5000/api/auth/google";
                        }}
                        className="w-full flex items-center justify-center gap-3 rounded-lg border border-white/20 bg-[#2D2D2D] hover:bg-[#3a3a3a] text-white py-2.5 transition"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
                            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.2 19 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z" />
                            <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.5-5.3l-6.2-5.2C29.3 35.1 26.8 36 24 36c-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.6 39.6 16.2 44 24 44z" />
                            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.4 5.6-6.7 7.1l6.2 5.2C38.6 36.8 44 31 44 24c0-1.3-.1-2.3-.4-3.5z" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="relative my-5">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-[#0A0A0A] px-3 text-gray-500">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Name</label>
                            <input
                                name="name"
                                type="text"
                                required
                                value={form.name}
                                onChange={handleChange}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                placeholder="Balakrishnan R"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Email</label>
                            <input
                                name="email"
                                type="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Password</label>
                            <input
                                name="password"
                                type="password"
                                required
                                minLength={6}
                                value={form.password}
                                onChange={handleChange}
                                className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B9FF66]/50"
                                placeholder="At least 6 characters"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B9FF66] text-black font-medium py-2.5 hover:bg-[#a6e85c] transition disabled:opacity-60"
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            {loading ? "Creating account..." : "Create account"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-400">
                        Already have an account?{" "}
                        <Link href="/login" className="text-[#B9FF66] hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right: Illustration */}
            <Authillustration />
        </div>
    );
}