
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AuthCallbackPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const token = searchParams.get("token");

        if (!token) {
            router.replace("/login?error=google_auth_failed");
            return;
        }

        localStorage.setItem("token", token);

        router.replace("/dashboard");
    }, [router, searchParams]);

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-[#B9FF66]" />

                <h1 className="text-xl font-semibold text-white">
                    Signing you in...
                </h1>

                <p className="text-gray-400 text-sm">
                    Please wait while we complete authentication.
                </p>
            </div>
        </div>
    );
}

