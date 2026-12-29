import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import ProjectSection from "../project-section";
import CodePreview from "../code-preview";

const code = `#include <InAPI.hpp>

int main() {
    App app;

    app.get("/", [] {
        return text("Hello from InAPI!");
    });

    app.run(8080);
}`;

export default function InAPI() {
    return (
        <ProjectSection
            id="inapi"
            title="InAPI"
            logo={images.LOGO.INAPI}
            description="Библиотека для создания HTTP-серверов на C++ с синтаксисом в стиле FastAPI."
            background="from-[#25432f] via-[#132319] to-[#09110c]"
            github={links.INAPI}
        >
            <CodePreview file="main.cpp" code={code}>
                <img src={images.PREVIEW.INAPI} alt="Маршруты InAPI в Swagger UI" loading="lazy" className="-mt-[5em] w-1/2 self-end rounded-xl" />
            </CodePreview>
        </ProjectSection>
    );
}
