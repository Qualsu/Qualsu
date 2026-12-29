import { pages } from '../config/routing/pages.rourte';
import { images } from '../config/routing/images.route';

export default function Navbar() {
    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50">
                <nav className="flex items-center justify-between rounded-b-2xl bg-black/10 px-7 py-6 backdrop-blur-xl">
                    <a href={pages.ROOT}>
                        <img src={images.LOGO.QUALSU_TEXT} alt="Qualsu logo" className="h-8" />
                    </a>

                    <div className="flex items-center gap-10">
                        <a href={pages.ABOUT}>О нас</a>
                        <a href={pages.QUAL_ID}>Qual ID</a>
                        <a href={pages.PROJECTS}>Проекты</a>
                        <a href={pages.STATUS}>Status</a>
                    </div>
                </nav>
            </header>

            <div className="h-24"></div>
        </>
    );
}
