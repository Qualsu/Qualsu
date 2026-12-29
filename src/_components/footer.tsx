import { links } from "../config/routing/links.route";
import { images } from "../config/routing/images.route";

export default function Footer(){
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-8 py-8">
            <div className="mx-auto max-w-7xl">
                <div className="flex items-center justify-between">
                    <a href={links.QUALSU}>
                        <img src={images.LOGO.QUALSU} className="w-60" alt="Qualsu logo"/>
                    </a>
                    <ul className="flex items-center gap-6 text-sm font-medium text-white/60">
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
                <hr className="my-8 border-white/10" />
                <span className="block text-center text-sm text-white/50">© 2021-{currentYear} <a href={links.QUALSU} className="transition-colors hover:text-white">Qualsu</a></span>
            </div>
        </footer>
    )
}