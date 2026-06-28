interface TestimonialCardProps {
    name: string;
    role: string;
    review: string;
}

export default function TestimonialCard({
    name,
    role,
    review,
}: TestimonialCardProps) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#B9FF66] hover:shadow-[0_0_40px_rgba(185,255,102,0.15)]">
            <div className="mb-4 text-[#B9FF66] text-xl">
                ⭐⭐⭐⭐⭐
            </div>

            <p className="text-zinc-300 leading-7">
                "{review}"
            </p>

            <div className="mt-6">
                <h3 className="font-semibold text-white">
                    {name}
                </h3>

                <p className="text-sm text-zinc-500">
                    {role}
                </p>
            </div>
        </div>
    );
}