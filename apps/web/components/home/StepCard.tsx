import { ReactNode } from "react";

type StepCardProps = {
    icon: ReactNode;
    title: string;
    description: string;
};

export default function StepCard({
    icon,
    title,
    description,
}: StepCardProps) {
    return (
        <div
            className="
        rounded-2xl
        border
        border-zinc-800
        bg-[#111111]
        p-6
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#B9FF66]
      "
        >
            <div className="mb-4 text-[#B9FF66]">
                {icon}
            </div>

            <h3 className="text-xl font-semibold text-white">
                {title}
            </h3>

            <p className="mt-3 text-zinc-400">
                {description}
            </p>
        </div>
    );
}