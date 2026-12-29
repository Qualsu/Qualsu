import { ArrowUpRight, Ellipsis } from "lucide-react";
import type { ProjectCardProps } from "../config/types/components.types";

export function ProjectCard({ title, description, logo, image, link, action }: ProjectCardProps) {
    const content = (
        <>
            <h3>
                <img src={logo} alt={title} className="h-[min(3vw,5.3dvh)]" />
            </h3>
            <p className="my-[min(1.25rem,2.8dvh)] text-[min(1.05vw,1.9dvh)] leading-snug text-white/80">{description}</p>
            <img src={image} alt="" loading="lazy" className="mt-auto aspect-3/2 w-full rounded-xl object-cover object-top" />
            <span className="mt-[min(1.5rem,3.3dvh)] flex items-center justify-between text-[min(1.1vw,2dvh)] text-amber-200 transition-colors duration-300 group-hover:text-amber-300">
                {action}
                {link ? <ArrowUpRight aria-hidden="true" /> : <Ellipsis aria-hidden="true" />}
            </span>
        </>
    );

    const card = "flex flex-col rounded-3xl bg-white/5 p-[min(1.75rem,4dvh)]";
    return link ? (
        <a href={link} className={`${card} group transition duration-300 ease-out hover:bg-white/10 motion-safe:hover:scale-102`}>{content}</a>
    ) : (
        <article className={`${card} opacity-60`}>{content}</article>
    );
}
