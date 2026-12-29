import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { pages } from '../config/routing/pages.rourte';
import { images } from '../config/routing/images.route';
import { projects } from '../config/routing/projects.route';

export default function Navbar() {
    const [projectsOpen, setProjectsOpen] = useState(false);
    const projectsRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!projectsOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!projectsRef.current?.contains(event.target as Node)) {
                setProjectsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setProjectsOpen(false);
                triggerRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [projectsOpen]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50">
                <nav className="flex flex-wrap items-center justify-center gap-3 rounded-b-2xl bg-black/10 px-3 py-4 backdrop-blur-xl sm:justify-between sm:px-7 sm:py-6">
                    <a href={pages.ROOT}>
                        <img src={images.LOGO.QUALSU_TEXT} alt="Qualsu logo" className="h-8" />
                    </a>

                    <div className="flex items-center gap-4 sm:gap-10">
                        <a href={pages.ABOUT}>О нас</a>
                        <a href={pages.QUAL_ID}>Qual ID</a>
                        <div ref={projectsRef} className="relative" onBlur={event => {
                            if (!event.currentTarget.contains(event.relatedTarget)) setProjectsOpen(false);
                        }}>
                            <button
                                ref={triggerRef}
                                type="button"
                                aria-expanded={projectsOpen}
                                aria-controls="navbar-projects"
                                onClick={() => setProjectsOpen(open => !open)}
                                className="flex cursor-pointer items-center gap-1 rounded-sm transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-white"
                            >
                                Проекты
                                <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-150 motion-reduce:transition-none ${projectsOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <ul
                                id="navbar-projects"
                                hidden={!projectsOpen}
                                className="absolute top-full left-1/2 mt-2 w-52 -translate-x-1/2 rounded-2xl bg-black/10 backdrop-blur-xl p-2 shadow-xl shadow-black/25"
                            >
                                {projects.map(project => (
                                    <li key={project.href}>
                                        <a
                                            href={project.href}
                                            onClick={() => setProjectsOpen(false)}
                                            className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm whitespace-nowrap transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                                        >
                                            <img src={project.icon} alt="" className="size-6 shrink-0 rounded-md object-contain" />
                                            {project.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <a href={pages.STATUS}>Status</a>
                    </div>
                </nav>
            </header>

            <div className="h-24"></div>
        </>
    );
}
