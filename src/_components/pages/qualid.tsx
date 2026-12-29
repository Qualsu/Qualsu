import { ArrowUpRight } from "lucide-react";
import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import { pages } from "../../config/routing/pages.rourte";

export default function QualID() {
    return (
        <section className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center gap-8 px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-16 lg:w-5/6 lg:flex-row lg:gap-10 lg:px-0 lg:pb-12 xl:gap-12" id={pages.IDS.QUAL_ID}>
            <div className="flex w-full min-w-0 flex-col items-start gap-4 lg:w-2/5 lg:shrink-0 lg:gap-6">
                <img src={images.LOGO.QUAL_ID} alt="Qual ID" className="w-full max-w-xs sm:max-w-sm lg:max-w-lg" />
                <h2 className="text-2xl leading-snug text-white/90 sm:text-3xl xl:text-4xl">Единая система аккаунтов</h2>
                <p className="max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl xl:text-3xl">Входите в сервисы Qualsu с одним аккаунтом</p>
                <a href={links.QUAL_ID} className="primary-button mt-2 min-h-12 gap-1 px-5 py-3 lg:mt-6 lg:min-h-16">
                    <span className="text-xl">Перейти</span>
                    <ArrowUpRight className="size-6" aria-hidden="true" />
                </a>
            </div>
            <img src={images.BANNER} alt="" width={1348} height={779} className="w-full min-w-0 lg:flex-1" />
        </section>
    )
}
