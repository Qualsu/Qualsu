import { images } from "../config/routing/images.route";
import { links } from "../config/routing/links.route";
import { pages } from "../config/routing/pages.rourte";

export default function QualID() {
    return (
        <main className="section-shell grid min-h-[300px] gap-8 sm:min-h-[350px] md:min-h-[400px] md:grid-cols-2 md:grid-rows-[1fr_auto]" id={pages.IDS.QUAL_ID}>
            <div className="intro-sequence flex flex-col gap-3 sm:gap-4">
                <img src={images.LOGO.QUAL_ID} alt="Logo" className="w-full max-w-[350px]"/>
                <h1 className="max-w-3xl text-xl leading-snug text-white/90 sm:mt-2 sm:text-4xl">Единая система аккаунтов</h1>
                <p className="max-w-xl text-sm text-white/65 sm:text-xl">Входите в сервисы Qualsu с одним аккаунтом</p>
            </div>
            <div className="intro-item [--intro-start:80ms] flex items-center justify-center md:col-start-2 md:row-span-2 md:row-start-1 md:justify-end">
                <img src={images.BANNER} alt="" className="h-auto w-full max-w-[600px] rounded-[1.2rem] sm:max-w-[700px] md:max-w-[800px]" />
            </div>
            <a href={links.QUAL_ID} className="intro-item [--intro-start:125ms] primary-button min-h-16 text-center text-xl! md:col-start-1 md:row-start-2 md:min-w-56 md:justify-self-start">
                Перейти
            </a>
        </main>
    )
}
