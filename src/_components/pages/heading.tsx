import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import { pages } from "../../config/routing/pages.rourte";

export default function Heading() {
    return (
        <section className="flex flex-col items-center justify-center px-8 pt-24 pb-16 text-center" id={pages.IDS.ABOUT}>
            <img 
                src={images.LOGO.QUALSU}
                alt="Logo" 
                className="w-full max-w-4xl"
            />

            <h1 className="text-4xl my-8">
                Кодим так, что Интернет плачет
            </h1>

            <div className="flex gap-5">
                <a 
                    href={links.GITHUB_QUALSU}
                    className="primary-button gap-3"
                >
                    <img 
                        src={images.ICON.GITHUB}
                        alt="GitHub" 
                        className="size-8"
                    />
                    <span className="text-xl">GitHub</span>
                </a>

                <a 
                    href={links.TELEGRAM_QUALSU}
                    className="primary-button gap-3"
                >
                    <img 
                        src={images.ICON.TELEGRAM}
                        alt="Telegram" 
                        className="size-8"
                    />
                    <span className="text-xl">Telegram</span>
                </a>
            </div>
        </section>
    )
}
