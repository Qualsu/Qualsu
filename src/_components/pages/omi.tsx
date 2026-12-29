import { images } from "../../config/routing/images.route";
import { links } from "../../config/routing/links.route";
import ProjectSection from "../project-section";
import CodePreview from "../code-preview";

const code = `func factorial(n: int): int
    if n <= 1: return 1
    return n * factorial(n - 1)
end

for i = 1 to 7
    println(factorial(i))
end`;

export default function Omi() {
    return (
        <ProjectSection
            id="omi"
            title="Omi"
            logo={images.LOGO.OMI}
            description="Интерпретируемый язык программирования со встроенными тестами и линтером."
            background="from-[#382756] via-[#1a1230] to-[#0f0a1e]"
            website={links.OMI}
            websiteLabel="Cайт"
            github={links.GITHUB_OMI}
        >
            <CodePreview file="example.omi" code={code}>
                <pre className="-mt-8 w-3/5 self-end overflow-x-auto rounded-xl bg-[#09090f] p-2 text-green-300 sm:w-1/2 sm:max-w-md sm:p-4 lg:-mt-12 xl:p-6">
                    {"$ omi run example.omi\n1\n2\n6\n24\n120\n720"}
                </pre>
            </CodePreview>
        </ProjectSection>
    );
}
