import TestimonialCard from "./TestimonialCard";

const testimonials = [
    {
        name: "Alex Johnson",
        role: "Software Engineer",
        review:
            "AI Job Copilot helped me optimize my resume and land interviews much faster.",
    },
    {
        name: "Sarah Lee",
        role: "Frontend Developer",
        review:
            "The ATS score feature was incredibly helpful. I finally started getting responses.",
    },
    {
        name: "David Kumar",
        role: "Data Analyst",
        review:
            "The interview preparation feature boosted my confidence before every interview.",
    },
];

export default function Testimonials() {
    return (
        <section className="bg-black py-28">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 text-center">
                    <p className="font-semibold uppercase tracking-[0.3em] text-[#B9FF66]">
                        TESTIMONIALS
                    </p>

                    <h2 className="mt-4 text-5xl font-bold text-white">
                        Loved by Job Seekers
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
                        See what our users say after using AI Job Copilot.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial) => (
                        <TestimonialCard
                            key={testimonial.name}
                            {...testimonial}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}