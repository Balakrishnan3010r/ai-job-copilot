import { ReactNode } from "react";
import Link from "next/link";

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    href: string;
}

export default function FeatureCard({
    icon,
    title,
    description,
    href,
}: FeatureCardProps) {
    return (
        <div
            className="
        group
        rounded-3xl
        border
        border-zinc-800
        bg-[#111111]
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#B9FF66]
        hover:shadow-[0_0_40px_rgba(185,255,102,0.15)]
      "
        >
            <div className="mb-6 text-[#B9FF66]">
                {icon}
            </div>

            <h3 className="text-2xl font-semibold text-white">
                {title}
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
                {description}
            </p>

            <Link
                href={href}
                className="
          mt-6
          inline-block
          font-medium
          text-[#B9FF66]
          transition-all
          group-hover:translate-x-2
        "
            >
                Learn More →
            </Link>
        </div>
    );
}