import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import ProjectSection from "../project-section";

export default function QualCloud() {
    return (
        <ProjectSection
            id="qualcloud"
            title="QualCloud"
            logo={images.LOGO.QUALCLOUD}
            description="Храните файлы в облаке и делитесь ими по ссылке с любого устройства."
            background="from-[#30264a] via-[#17132b] to-[#0d0b18]"
            website={links.QUALCLOUD}
        >
            <div className="flex w-full min-w-0 justify-center lg:flex-1">
                <img src={images.PREVIEW.QUALCLOUD} alt="Загрузка файлов в QualCloud" loading="lazy" width={1590} height={936} className="w-full" />
            </div>
        </ProjectSection>
    );
}
