import {
    Brain,
    Target,
    FileText,
    Mail,
    Briefcase,
    BarChart3,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
    {
        icon: <Brain size={40} />,
        title: "Resume Analyzer",
        description:
            "Analyze your resume with AI and receive actionable suggestions.",
        href: "/dashboard/resumes",
    },
    {
        icon: <Target size={40} />,
        title: "ATS Score",
        description:
            "Improve your ATS compatibility before applying for jobs.",
        href: "/dashboard/ats",
    },
    {
        icon: <Briefcase size={40} />,
        title: "Job Match",
        description:
            "Compare your resume against job descriptions instantly.",
        href: "/dashboard/ats",
    },
    {
        icon: <Mail size={40} />,
        title: "Cover Letter AI",
        description:
            "Generate personalized cover letters in seconds.",
        href: "/dashboard/cover-letter",
    },
    {
        icon: <FileText size={40} />,
        title: "Interview Prep",
        description:
            "Practice AI-generated interview questions with confidence.",
        href: "/dashboard/interview",
    },
    {
        icon: <BarChart3 size={40} />,
        title: "Application Tracker",
        description:
            "Track every job application from one modern dashboard.",
        href: "/dashboard/applications",
    },
];

export default function Features() {
    return (
        <section
            id="features"
            className="bg-black py-28"
        >
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 text-center">

                    <p className="font-semibold uppercase tracking-[0.3em] text-[#B9FF66]">
                        FEATURES
                    </p>

                    <h2 className="mt-4 text-5xl font-bold text-white">
                        Why Choose AI Job Copilot
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
                        Everything you need to land your dream job faster with AI.
                    </p>

                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {features.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            href={feature.href}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}