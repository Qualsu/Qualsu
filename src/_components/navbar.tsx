import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { pages } from '../config/routing/pages.rourte';
import { images } from '../config/routing/images.route';
import { projects, sections } from '../config/routing/projects.route';

export default function Navbar() {
    const [openMenu, setOpenMenu] = useState<'mobile' | 'projects' | null>(null);
    const projectsRef = useRef<HTMLDivElement>(null);
    const projectsTriggerRef = useRef<HTMLButtonElement>(null);
    const mobileRef = useRef<HTMLDivElement>(null);
    const mobileTriggerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!openMenu) return;

        const menuRef = openMenu === 'mobile' ? mobileRef : projectsRef;
        const triggerRef = openMenu === 'mobile' ? mobileTriggerRef : projectsTriggerRef;
        const desktop = window.matchMedia('(min-width: 64rem)');

        const closeMenu = () => setOpenMenu(null);

        const handlePointerDown = (event: PointerEvent) => {
            if (!menuRef.current?.contains(event.target as Node)) {
                closeMenu();
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeMenu();
                triggerRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        desktop.addEventListener('change', closeMenu);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
            desktop.removeEventListener('change', closeMenu);
        };
    }, [openMenu]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50">
                <nav className="relative isolate flex items-center justify-between gap-3 px-4 py-2 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-b-2xl before:bg-black/10 before:backdrop-blur-xl sm:px-7 lg:py-6">
                    <a href={pages.ROOT}>
                        <img src={images.LOGO.QUALSU_TEXT} alt="Qualsu logo" className="h-6 sm:h-8" />
                    </a>

                    <div ref={mobileRef} className="lg:hidden" onBlur={event => {
                        if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
                    }}>
                        <button
                            ref={mobileTriggerRef}
                            type="button"
                            aria-label="Меню"
                            aria-expanded={openMenu === 'mobile'}
                            aria-controls="navbar-mobile"
                            onClick={() => setOpenMenu(menu => menu === 'mobile' ? null : 'mobile')}
                            className="grid size-11 cursor-pointer place-items-center rounded-xl bg-white/10 hover:bg-white/15 focus-visible:outline focus-visible:outline-white"
                        >
                            {openMenu === 'mobile' ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>

                        <ul
                            id="navbar-mobile"
                            hidden={openMenu !== 'mobile'}
                            className="absolute inset-x-4 top-full mt-2 max-h-104 overflow-y-auto overscroll-contain rounded-2xl bg-black/10 p-2 shadow-xl shadow-black/25 backdrop-blur-xl sm:inset-x-auto sm:right-7 sm:w-72 landscape:max-h-56"
                        >
                            {sections.map(section => (
                                <li key={section.href}>
                                    <a
                                        href={section.href}
                                        onClick={() => setOpenMenu(null)}
                                        className="flex min-h-11 items-center gap-3 rounded-xl px-4 text-base hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                                    >
                                        {'icon' in section && <img src={section.icon} alt="" className="size-6 shrink-0 rounded-md object-contain" />}
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="hidden items-center gap-10 lg:flex">
                        <a href={pages.ABOUT} className="flex min-h-11 items-center whitespace-nowrap">О нас</a>
                        <a href={pages.QUAL_ID} className="flex min-h-11 items-center whitespace-nowrap">Qual ID</a>
                        <div ref={projectsRef} className="relative" onBlur={event => {
                            if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
                        }}>
                            <button
                                ref={projectsTriggerRef}
                                type="button"
                                aria-expanded={openMenu === 'projects'}
                                aria-controls="navbar-projects"
                                onClick={() => setOpenMenu(menu => menu === 'projects' ? null : 'projects')}
                                className="flex min-h-11 cursor-pointer items-center gap-1 rounded-sm whitespace-nowrap transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-white"
                            >
                                Проекты
                                <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-150 motion-reduce:transition-none ${openMenu === 'projects' ? 'rotate-180' : ''}`} />
                            </button>

                            <ul
                                id="navbar-projects"
                                hidden={openMenu !== 'projects'}
                                className="absolute top-full left-1/2 mt-2 max-h-80 w-52 -translate-x-1/2 overflow-y-auto overscroll-contain rounded-2xl bg-black/10 p-2 shadow-xl shadow-black/25 backdrop-blur-xl"
                            >
                                {projects.map(project => (
                                    <li key={project.href}>
                                        <a
                                            href={project.href}
                                            onClick={() => setOpenMenu(null)}
                                            className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm whitespace-nowrap transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                                        >
                                            <img src={project.icon} alt="" className="size-6 shrink-0 rounded-md object-contain" />
                                            {project.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <a href={pages.STATUS} className="flex min-h-11 items-center">Status</a>
                    </div>
                </nav>
            </header>

        </>
    );
}
