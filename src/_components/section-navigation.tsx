import { useEffect, useState } from 'react';
import { pages } from '../config/routing/pages.rourte';
import { sections } from '../config/routing/projects.route';

export default function SectionNavigation() {
    const [activeSection, setActiveSection] = useState(pages.ABOUT);

    useEffect(() => {
        const viewport = document.getElementById('slide-viewport');
        if (!viewport) return;

        const slides = Array.from(viewport.querySelectorAll<HTMLElement>('main > section, footer'));
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    setActiveSection(`#${entry.target.id}`);
                }
            }
        }, { root: viewport, rootMargin: '-49% 0px -49% 0px' });

        slides.filter(slide => slide.id).forEach(slide => observer.observe(slide));

        const header = document.querySelector<HTMLElement>('header');
        let nextScrollAt = 0;
        let lastWheelAt = -Infinity;
        let touchStart: { x: number; y: number } | null = null;
        let verticalSwipe = false;

        const isMenu = (target: EventTarget | null) =>
            target instanceof Element && target.closest('#navbar-projects, #navbar-mobile');

        const moveSlide = (direction: number) => {
            if (performance.now() < nextScrollAt) return;

            const height = viewport.clientHeight;
            const atBottom = viewport.scrollTop + height >= viewport.scrollHeight - 1;
            const current = atBottom ? slides.length - 1 : slides.findIndex(slide => slide.getBoundingClientRect().bottom > height / 2);
            const slide = slides[current];
            if (!slide) return;

            const bounds = slide.getBoundingClientRect();
            const remaining = direction > 0 ? bounds.bottom - height : -bounds.top;

            if (bounds.height > height && remaining > 2) {
                nextScrollAt = performance.now() + 500;
                const step = Math.min(remaining, height - (header?.offsetHeight ?? 0));
                viewport.scrollBy({ top: direction * step });
                return;
            }

            const target = slides[current + direction];
            if (target) {
                nextScrollAt = performance.now() + 500;
                const alignEnd = target.tagName === 'FOOTER' || (direction < 0 && target.offsetHeight > height);
                target.scrollIntoView({ block: alignEnd ? 'end' : 'start' });
            }
        };

        const handleWheel = (event: WheelEvent) => {
            if (event.ctrlKey || event.shiftKey || !event.deltaY || isMenu(event.target)) return;

            const code = event.target instanceof Element ? event.target.closest('pre') : null;
            if (code && code.scrollWidth > code.clientWidth && Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

            event.preventDefault();
            const now = performance.now();
            const newGesture = now - lastWheelAt > 250;
            lastWheelAt = now;
            if (newGesture) moveSlide(Math.sign(event.deltaY));
        };

        const handleTouchStart = (event: TouchEvent) => {
            verticalSwipe = false;
            if (event.touches.length !== 1 || isMenu(event.target)) {
                touchStart = null;
                return;
            }
            const touch = event.touches[0];
            touchStart = { x: touch.clientX, y: touch.clientY };
        };

        const handleTouchMove = (event: TouchEvent) => {
            if (!touchStart || event.touches.length !== 1) {
                touchStart = null;
                return;
            }

            const touch = event.touches[0];
            const dx = Math.abs(touch.clientX - touchStart.x);
            const dy = Math.abs(touch.clientY - touchStart.y);

            if (!verticalSwipe) {
                if (Math.max(dx, dy) < 8) return;
                if (dx >= dy) {
                    touchStart = null;
                    return;
                }
                verticalSwipe = true;
            }

            if (event.cancelable) event.preventDefault();
        };

        const handleTouchEnd = (event: TouchEvent) => {
            if (touchStart && verticalSwipe) {
                const distance = touchStart.y - event.changedTouches[0].clientY;
                if (Math.abs(distance) >= 40) moveSlide(Math.sign(distance));
            }
            touchStart = null;
            verticalSwipe = false;
        };

        const handleTouchCancel = () => {
            touchStart = null;
            verticalSwipe = false;
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.ctrlKey || event.altKey || event.metaKey || isMenu(event.target)) return;
            if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;

            const isSpace = event.key === ' ';
            if (isSpace && event.target instanceof Element && event.target.closest('a, button')) return;

            const down = event.key === 'ArrowDown' || event.key === 'PageDown' || (isSpace && !event.shiftKey);
            const up = event.key === 'ArrowUp' || event.key === 'PageUp' || (isSpace && event.shiftKey);
            if (!down && !up) return;

            event.preventDefault();
            if (!event.repeat) moveSlide(down ? 1 : -1);
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: false });
        window.addEventListener('touchend', handleTouchEnd);
        window.addEventListener('touchcancel', handleTouchCancel);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            observer.disconnect();
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
            window.removeEventListener('touchcancel', handleTouchCancel);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <nav aria-label="Навигация по секциям" className="fixed top-1/2 right-0 z-40 flex -translate-y-1/2 flex-col sm:right-2 lg:right-4 max-lg:landscape:mt-4">
            {sections.map(({ title, href }) => (
                <a
                    key={href}
                    href={href}
                    title={title}
                    aria-label={title}
                    aria-current={activeSection === href ? 'location' : undefined}
                    className="group grid h-7 w-6 place-items-center rounded-full focus-visible:outline focus-visible:outline-white sm:size-8 xl:size-10 max-lg:landscape:h-6"
                >
                    <span
                        aria-hidden="true"
                        className={`w-1.5 rounded-full transition-[height,background-color] duration-200 motion-reduce:transition-none sm:w-2 ${activeSection === href ? 'h-5 bg-white' : 'h-2 bg-white/40 group-hover:bg-white/80'}`}
                    />
                </a>
            ))}
        </nav>
    );
}
