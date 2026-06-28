const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Netflix",
    "OpenAI",
    "Adobe",
    "Spotify",
];

export default function TrustedBy() {
    return (
        <section className="overflow-hidden border-y border-zinc-800 bg-black py-10">
            <div className="mb-8 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                    Trusted by students applying to
                </p>
            </div>

            <div className="flex animate-marquee whitespace-nowrap">
                {[...companies, ...companies].map((company, index) => (
                    <div
                        key={index}
                        className="mx-10 text-2xl font-semibold text-zinc-500 transition-colors duration-300 hover:text-[#B9FF66]"
                    >
                        {company}
                    </div>
                ))}
            </div>
        </section>
    );
}