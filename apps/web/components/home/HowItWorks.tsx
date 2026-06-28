import { Upload, Brain, Target, Rocket } from "lucide-react";
import StepCard from "./StepCard";

const steps = [
    {
        icon: <Upload className="h-10 w-10" />,
        title: "Upload Resume",
        description: "Upload your resume in PDF format.",
    },
    {
        icon: <Brain className="h-10 w-10" />,
        title: "AI Analysis",
        description: "Our AI analyzes your resume and finds improvements.",
    },
    {
        icon: <Target className="h-10 w-10" />,
        title: "Job Match",
        description: "Compare your resume with job descriptions.",
    },
    {
        icon: <Rocket className="h-10 w-10" />,
        title: "Apply with Confidence",
        description: "Generate cover letters and prepare for interviews.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="bg-[#0A0A0A] py-24">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-center text-4xl font-bold text-white">
                    How It Works
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
                    Four simple steps to accelerate your job search with AI.
                </p>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step) => (
                        <StepCard
                            key={step.title}
                            icon={step.icon}
                            title={step.title}
                            description={step.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}