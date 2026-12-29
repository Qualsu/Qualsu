import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import { pages } from "../../config/routing/pages.rourte";

export default function Heading() {
    return (
        <section className="flex min-h-dvh flex-col items-center justify-center px-4 pt-20 pb-12 text-center sm:px-8 sm:pt-24 sm:pb-16" id={pages.IDS.ABOUT}>
            <img 
                src={images.LOGO.QUALSU}
                alt="Logo"
                width={1323}
                height={321}
                className="w-full max-w-4xl"
            />

            <h1 className="my-6 text-2xl sm:my-8 sm:text-3xl lg:text-4xl">
                Кодим так, что Интернет плачет
            </h1>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
                <a 
                    href={links.GITHUB_QUALSU}
                    className="primary-button gap-2 px-3 py-3 sm:gap-3 sm:px-5"
                >
                    <img 
                        src={images.ICON.GITHUB}
                        alt="GitHub" 
                        className="size-6 sm:size-8"
                    />
                    <span className="text-base sm:text-xl">GitHub</span>
                </a>

                <a 
                    href={links.TELEGRAM_QUALSU}
                    className="primary-button gap-2 px-3 py-3 sm:gap-3 sm:px-5"
                >
                    <img 
                        src={images.ICON.TELEGRAM}
                        alt="Telegram" 
                        className="size-6 sm:size-8"
                    />
                    <span className="text-base sm:text-xl">Telegram</span>
                </a>
            </div>
        </section>
    )
}
