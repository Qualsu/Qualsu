import { ArrowUpRight, Ellipsis } from "lucide-react";
import type { ProjectCardProps } from "../config/types/components.types";

export function ProjectCard({ title, description, logo, image, link, action }: ProjectCardProps) {
    const content = (
        <>
            <h3>
                <img src={logo} alt={title} className="h-[3vw]" />
            </h3>
            <p className="my-5 text-[1.05vw] leading-snug text-white/80">{description}</p>
            <img src={image} alt="" loading="lazy" className="mt-auto aspect-3/2 w-full rounded-xl object-cover object-top" />
            <span className="mt-6 flex items-center justify-between text-[1.1vw] text-amber-200 transition-colors duration-300 group-hover:text-amber-300">
                {action}
                {link ? <ArrowUpRight aria-hidden="true" /> : <Ellipsis aria-hidden="true" />}
            </span>
        </>
    );

    const card = "flex flex-col rounded-3xl bg-white/5 p-7";
    return link ? (
        <a href={link} className={`${card} group transition duration-300 ease-out hover:bg-white/10 motion-safe:hover:scale-102`}>{content}</a>
    ) : (
        <article className={`${card} opacity-60`}>{content}</article>
    );
}
