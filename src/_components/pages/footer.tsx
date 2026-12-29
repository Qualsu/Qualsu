import { links } from "../../config/routing/links.route";
import { images } from "../../config/routing/images.route";

export default function Footer(){
    const currentYear = new Date().getFullYear();

    return (
        <footer className="px-4 py-6 sm:px-8 sm:py-3">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-6 sm:gap-y-2">
                    <a href={links.QUALSU}>
                        <img src={images.LOGO.QUALSU} className="w-36" alt="Qualsu logo"/>
                    </a>
                    <span className="block text-center text-sm text-white/50">© 2021-{currentYear} <a href={links.QUALSU} className="transition-colors hover:text-white">Qualsu</a></span>
                    <ul className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
                        <li>
                            <a href={links.FEEDBACK} target="_blank" className="transition-colors hover:text-white">Feedback</a>
                        </li>
                        <li>
                            <a href={links.QUAL_ID} target="_blank" className="transition-colors hover:text-white">Qual ID</a>
                        </li>
                        <li>
                            <a href={links.STATUS} target="_blank" className="transition-colors hover:text-white">Status</a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}
