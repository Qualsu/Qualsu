import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import ProjectSection from "../project-section";

export default function Shrtl() {
    return (
        <ProjectSection
            id="shrtl"
            title="Shrtl://"
            logo={images.LOGO.SHRTL}
            description="Сокращайте длинные адреса и делитесь файлами по одной ссылке."
            background="from-[#203958] via-[#101a30] to-[#080e1c]"
            website={links.SHRTL}
        >
            <div className="flex w-full min-w-0 justify-center lg:flex-1">
                <img src={images.PREVIEW.SHRTL} alt="Форма сокращения ссылки в Shrtl://" loading="lazy" width={1344} height={1060} className="w-full rounded-2xl lg:w-5/6 lg:rounded-3xl" />
            </div>
        </ProjectSection>
    );
}
