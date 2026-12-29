import { ArrowUpRight } from "lucide-react";
import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import { pages } from "../../config/routing/pages.rourte";

export default function QualID() {
    return (
        <section className="mx-auto flex min-h-screen w-5/6 max-w-[150dvh] items-center justify-center gap-12 py-[min(6rem,12dvh)]" id={pages.IDS.QUAL_ID}>
            <div className="flex w-2/5 flex-col items-start gap-[min(1.5rem,3.6dvh)]">
                <img src={images.LOGO.QUAL_ID} alt="Qual ID" className="w-full max-w-lg" />
                <h1 className="text-[min(2.25rem,5dvh)] leading-snug text-white/90">Единая система аккаунтов</h1>
                <p className="max-w-xl text-[min(1.875rem,4.2dvh)] leading-relaxed text-white/65">Входите в сервисы Qualsu с одним аккаунтом</p>
                <a href={links.QUAL_ID} className="primary-button mt-6 min-h-16 gap-1">
                    <span className="text-xl">Перейти</span>
                    <ArrowUpRight className="size-6" aria-hidden="true" />
                </a>
            </div>
            <img src={images.BANNER} alt="" className="w-3/5 min-w-0" />
        </section>
    )
}
