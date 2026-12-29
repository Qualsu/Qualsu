import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import { pages } from "../../config/routing/pages.rourte";
import ProjectSection from "../project-section";

export default function Status() {
    return (
        <ProjectSection
            id={pages.IDS.STATUS}
            title="Status"
            logo={images.LOGO.STATUS}
            description="Проверяйте доступность сервисов Qualsu и следите за работой серверов."
            background="from-[#224243] via-[#0d2021] to-[#071213]"
            website={links.STATUS}
        >
            <div className="flex min-w-0 flex-1 justify-center">
                <img src={images.PREVIEW.STATUS} alt="Пример отчёта о доступности сервисов Qualsu" loading="lazy" className="w-5/6 rounded-3xl" />
            </div>
        </ProjectSection>
    );
}
