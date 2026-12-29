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

const button = "flex min-h-12 items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-base hover:bg-white/15 lg:px-5 lg:py-4 lg:text-lg";

export default function ProjectSection({
    id, title, logo, description, background, website, websiteLabel = "Перейти", github, children
}: ProjectSectionProps) {
    return (
        <section id={id} className={`flex min-h-dvh items-center bg-radial-[at_75%_45%] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pb-12 ${background}`}>
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-5 sm:px-8 lg:w-5/6 lg:flex-row lg:gap-10 lg:px-0 xl:gap-12">
                <div className="flex w-full min-w-0 flex-col items-start gap-5 lg:w-2/5 lg:shrink-0 lg:gap-6 xl:gap-8">
                    <h2 className="w-full">
                        <img src={logo} alt={title} className="h-12 w-full object-contain object-left sm:h-16 xl:h-20" />
                    </h2>
                    <p className="text-lg leading-snug text-white/80 sm:text-xl xl:text-2xl">{description}</p>
                    <div className="flex flex-wrap gap-3 lg:mt-2">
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
