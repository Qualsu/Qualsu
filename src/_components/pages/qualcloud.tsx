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
            <div className="flex min-w-0 flex-1 justify-center">
                <img src={images.PREVIEW.QUALCLOUD} alt="Загрузка файлов в QualCloud" loading="lazy" className="w-full" />
            </div>
        </ProjectSection>
    );
}
