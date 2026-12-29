import { useEffect, useState } from 'react';
import { pages } from '../config/routing/pages.rourte';
import { projects } from '../config/routing/projects.route';

const sections = [
    { title: 'О нас', href: pages.ABOUT },
    { title: 'Qual ID', href: pages.QUAL_ID },
    ...projects,
    { title: 'Status', href: pages.STATUS },
];

export default function SectionNavigation() {
    const [activeSection, setActiveSection] = useState(pages.ABOUT);

    useEffect(() => {
        const slides = Array.from(document.querySelectorAll<HTMLElement>('main > section, footer'));
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    setActiveSection(`#${entry.target.id}`);
                }
            }
        }, { rootMargin: '-49% 0px -49% 0px' });

        slides.filter(slide => slide.id).forEach(slide => observer.observe(slide));

        let nextScrollAt = 0;

        const handleWheel = (event: WheelEvent) => {
            if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

            event.preventDefault();
            if (performance.now() < nextScrollAt) return;

            const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            const current = atBottom ? slides.length - 1 : slides.findIndex(slide => slide.getBoundingClientRect().bottom > window.innerHeight / 2);
            const target = slides[current + Math.sign(event.deltaY)];

            if (target) {
                nextScrollAt = performance.now() + 400;
                target.scrollIntoView({ block: target.tagName === 'FOOTER' ? 'end' : 'start' });
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            observer.disconnect();
            window.removeEventListener('wheel', handleWheel);
        };
    }, []);

    return (
        <nav aria-label="Навигация по секциям" className="fixed top-1/2 right-0 z-40 flex -translate-y-1/2 flex-col sm:right-2 lg:right-4">
            {sections.map(({ title, href }) => (
                <a
                    key={href}
                    href={href}
                    title={title}
                    aria-label={title}
                    aria-current={activeSection === href ? 'location' : undefined}
                    className="group grid h-8 w-8 place-items-center rounded-full focus-visible:outline focus-visible:outline-white sm:h-10 sm:w-10 [@media(max-height:500px)]:h-6"
                >
                    <span
                        aria-hidden="true"
                        className={`w-2 rounded-full transition-[height,background-color] duration-200 motion-reduce:transition-none ${activeSection === href ? 'h-5 bg-white' : 'h-2 bg-white/40 group-hover:bg-white/80'}`}
                    />
                </a>
            ))}
        </nav>
    );
}
