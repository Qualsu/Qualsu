import { ArrowUpRight, Ellipsis } from "lucide-react";
import type { ProjectCardProps } from "../config/types/components.types";

export function ProjectCard({ title, description, logo, image, link, action }: ProjectCardProps) {
    const content = (
        <>
            <h3>
                <img src={logo} alt={title} className="h-10 max-w-full object-contain object-left lg:h-12" />
            </h3>
            <p className="my-4 text-base leading-snug text-white/80 xl:my-5 xl:text-lg">{description}</p>
            <img src={image} alt="" loading="lazy" className="mt-auto aspect-3/2 w-full rounded-xl object-cover object-top" />
            <span className="mt-4 flex items-center justify-between gap-2 text-base xl:mt-6 xl:text-lg text-amber-200 transition-colors duration-300 group-hover:text-amber-300">
                {action}
                {link ? <ArrowUpRight aria-hidden="true" /> : <Ellipsis aria-hidden="true" />}
            </span>
        </>
    );

    const card = "flex min-w-0 flex-col rounded-3xl bg-white/5 p-4 lg:p-5 xl:p-7";
    return link ? (
        <a href={link} className={`${card} group transition duration-300 ease-out hover:bg-white/10 motion-safe:hover:scale-102`}>{content}</a>
    ) : (
        <article className={`${card} opacity-60`}>{content}</article>
    );
}
