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
            <div className="flex min-w-0 flex-1 justify-center">
                <img src={images.PREVIEW.SHRTL} alt="Форма сокращения ссылки в Shrtl://" loading="lazy" className="w-5/6 rounded-3xl" />
            </div>
        </ProjectSection>
    );
}
