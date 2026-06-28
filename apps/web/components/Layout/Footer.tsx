import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 bg-black">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

                <div>
                    <h3 className="text-xl font-bold text-white">
                        🚀 AI Job Copilot
                    </h3>

                    <p className="mt-2 text-sm text-zinc-500">
                        Built with Next.js, TypeScript & AI.
                    </p>
                </div>

                <div className="flex gap-8 text-sm text-zinc-400">
                    <Link href="#features">Features</Link>
                    <Link href="#pricing">Pricing</Link>
                    <Link href="#">Privacy</Link>
                    <Link href="#">Terms</Link>
                </div>

                <p className="text-sm text-zinc-500">
                    © 2026 AI Job Copilot. All rights reserved.
                </p>

            </div>
        </footer>
    );
}