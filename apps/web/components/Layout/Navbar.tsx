import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#0A0A0A]/90 backdrop-blur">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl">🚀</span>

                    <span className="text-xl font-bold text-white">
                        AI Job Copilot
                    </span>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm text-zinc-300 transition hover:text-[#B9FF66]"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right Side */}
                <div className="hidden items-center gap-4 md:flex">

                    <Link href="/login">
                        <Button
                            variant="ghost"
                            className="text-white hover:text-[#B9FF66]"
                        >
                            Sign In
                        </Button>
                    </Link>

                    <Link href="/register">
                        <Button className="bg-[#B9FF66] text-black hover:bg-lime-300">
                            Get Started
                        </Button>
                    </Link>

                </div>

            </div>
        </header>
    );
}