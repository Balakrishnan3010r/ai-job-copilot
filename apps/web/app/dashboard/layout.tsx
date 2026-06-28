"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, FileText, Briefcase, LogOut } from "lucide-react";
import { Target } from "lucide-react";
import { Mail } from "lucide-react";
import { MessageCircleQuestion } from "lucide-react";


const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Resumes", href: "/dashboard/resumes", icon: FileText },
    { name: "Applications", href: "/dashboard/applications", icon: Briefcase },
    { name: "ATS Score", href: "/dashboard/ats", icon: Target },
    { name: "Cover Letter", href: "/dashboard/cover-letter", icon: Mail },
    { name: "Interview Prep", href: "/dashboard/interview", icon: MessageCircleQuestion },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 flex flex-col p-6">
                <Link href="/" className="flex items-center gap-2 mb-10">
                    <span className="text-2xl">🚀</span>
                    <span className="text-lg font-bold text-white">AI Job Copilot</span>
                </Link>

                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition ${active
                                    ? "bg-[#B9FF66]/10 text-[#B9FF66]"
                                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/5 hover:text-red-400 transition"
                >
                    <LogOut className="w-4 h-4" />
                    Log out
                </button>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-8 overflow-y-auto">{children}</main>
        </div>
    );
}