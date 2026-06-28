import PricingCard from "./PricingCard";

const plans = [
    {
        title: "Free",
        price: "$0",
        description: "Perfect for getting started.",
        features: [
            "Resume Analysis",
            "ATS Score",
            "3 AI Credits",
        ],
    },
    {
        title: "Pro",
        price: "$19",
        description: "Everything you need to land interviews.",
        features: [
            "Unlimited AI",
            "Resume Optimizer",
            "Interview Prep",
            "Application Tracker",
        ],
        popular: true,
    },
    {
        title: "Team",
        price: "$49",
        description: "For career coaches and teams.",
        features: [
            "Everything in Pro",
            "Team Dashboard",
            "Priority Support",
        ],
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="bg-black py-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center">
                    <p className="font-semibold uppercase tracking-[0.3em] text-[#B9FF66]">
                        PRICING
                    </p>

                    <h2 className="mt-4 text-5xl font-bold text-white">
                        Simple Pricing
                    </h2>

                    <p className="mt-6 text-zinc-400">
                        Choose the plan that fits your career goals.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {plans.map((plan) => (
                        <PricingCard key={plan.title} {...plan} />
                    ))}
                </div>
            </div>
        </section>
    );
}