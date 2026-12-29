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
            <div className="flex w-full min-w-0 justify-center lg:flex-1">
                <img src={images.PREVIEW.STATUS} alt="Пример отчёта о доступности сервисов Qualsu" loading="lazy" width={1076} height={670} className="w-full rounded-2xl lg:w-5/6 lg:rounded-3xl" />
            </div>
        </ProjectSection>
    );
}
