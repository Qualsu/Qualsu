import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { images } from "../config/routing/images.route";

type ProjectSectionProps = {
    id: string;
    title: string;
    logo: string;
    description: string;
    background: string;
    website?: string;
    websiteLabel?: string;
    github?: string;
    children: ReactNode;
};

const button = "flex items-center gap-2 rounded-xl bg-white/10 px-5 py-4 text-lg hover:bg-white/15";

export default function ProjectSection({
    id, title, logo, description, background, website, websiteLabel = "Перейти", github, children
}: ProjectSectionProps) {
    return (
        <section id={id} className={`flex min-h-screen items-center bg-radial-[at_75%_45%] pt-[clamp(5rem,13.4dvh,6rem)] pb-[min(4rem,8dvh)] ${background}`}>
            <div className="mx-auto flex w-5/6 max-w-[150dvh] items-center gap-12">
                <div className="flex w-2/5 shrink-0 flex-col items-start gap-8">
                    <h2>
                        <img src={logo} alt={title} className="h-[min(5.5vw,9.8dvh)] w-full object-contain object-left" />
                    </h2>
                    <p className="text-[min(1.55vw,2.7dvh)] leading-snug text-balance text-white/80">{description}</p>
                    <div className="mt-2 flex flex-wrap gap-3">
                        {website && (
                            <a href={website} className={button}>
                                {websiteLabel}
                                <ArrowUpRight aria-hidden="true" />
                            </a>
                        )}
                        {github && (
                            <a href={github} className={button}>
                                <img src={images.ICON.GITHUB} alt="" className="size-6" />
                                GitHub
                                <ArrowUpRight aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
                {children}
            </div>
        </section>
    );
}
