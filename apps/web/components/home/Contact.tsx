import { Button } from "@/components/ui/button";

export default function Contact() {
    return (
        <section
            id="contact"
            className="bg-black py-28"
        >
            <div className="mx-auto max-w-3xl px-6">

                <div className="mb-12 text-center">
                    <p className="font-semibold uppercase tracking-[0.3em] text-[#B9FF66]">
                        CONTACT
                    </p>

                    <h2 className="mt-4 text-5xl font-bold text-white">
                        Let's Talk
                    </h2>

                    <p className="mt-6 text-zinc-400">
                        Have a question or feedback? We'd love to hear from you.
                    </p>
                </div>

                <form className="space-y-6 rounded-3xl border border-zinc-800 bg-[#111111] p-8">

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-[#B9FF66]"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-[#B9FF66]"
                    />

                    <textarea
                        rows={5}
                        placeholder="Your Message"
                        className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-[#B9FF66]"
                    />

                    <Button className="w-full bg-[#B9FF66] text-black hover:bg-lime-300">
                        Send Message
                    </Button>

                </form>
            </div>
        </section>
    );
}