import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import ProjectSection from "../project-section";
import CodePreview, { WindowBar } from "../code-preview";

const code = `#include <InSDL/InSDL.hpp>

int main() {
    insdl::App app;
    app.init(800, 600, "My InSDL App");

    while (!app.quit) {
        insdl::handleEvent(app);
        app.clear();
        app.update();
    }

    return 0;
}`;

export default function InSDL() {
    return (
        <ProjectSection
            id="insdl"
            title="InSDL"
            logo={images.LOGO.INSDL}
            description="Фреймворк на C++ для создания игр и графических приложений на SDL3."
            background="from-[#482237] via-[#260f1b] to-[#150a10]"
            github={links.INSDL}
        >
            <CodePreview file="main.cpp" code={code}>
                <div className="-mt-12 w-1/2 self-end overflow-hidden rounded-xl text-xs sm:-mt-16 sm:max-w-md sm:text-sm lg:-mt-24">
                    <WindowBar title="CppDodge" />
                    <img src={images.PREVIEW.INSDL} alt="Кадр игры на InSDL" loading="lazy" width={542} height={314} className="w-full" />
                </div>
            </CodePreview>
        </ProjectSection>
    );
}
