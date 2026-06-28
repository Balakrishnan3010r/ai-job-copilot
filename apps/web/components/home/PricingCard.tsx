import { Button } from "@/components/ui/button";

interface PricingCardProps {
    title: string;
    price: string;
    description: string;
    features: string[];
    popular?: boolean;
}

export default function PricingCard({
    title,
    price,
    description,
    features,
    popular,
}: PricingCardProps) {
    return (
        <div
            className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 ${popular
                    ? "border-[#B9FF66] bg-[#111111] shadow-[0_0_40px_rgba(185,255,102,0.15)]"
                    : "border-zinc-800 bg-[#111111]"
                }`}
        >
            {popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#B9FF66] px-4 py-1 text-sm font-semibold text-black">
                    Most Popular
                </span>
            )}

            <h3 className="text-2xl font-bold text-white">{title}</h3>

            <p className="mt-2 text-zinc-400">{description}</p>

            <div className="mt-6">
                <span className="text-5xl font-bold text-white">{price}</span>
                <span className="text-zinc-500">/month</span>
            </div>

            <ul className="mt-8 space-y-3">
                {features.map((feature) => (
                    <li key={feature} className="text-zinc-300">
                        ✅ {feature}
                    </li>
                ))}
            </ul>

            <Button className="mt-8 w-full bg-[#B9FF66] text-black hover:bg-lime-300">
                Get Started
            </Button>
        </div>
    );
}