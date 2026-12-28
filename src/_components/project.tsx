import { ProjectCard } from "./card";
import Develop from "./develop";
import { projects } from "../config/routing/projects.route";
import { pages } from "../config/routing/pages.rourte";

export default function Project() {
    return (
        <main className="section-shell flex flex-col gap-8" id={pages.IDS.PROJECTS}>
            <div className="flex flex-col items-start gap-3 sm:gap-4">
                <h1 className="intro-item section-heading">Проекты</h1>
            </div>

            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <h2 className="intro-item [--intro-start:65ms] text-xl font-semibold tracking-tight text-white/75 sm:text-2xl">Приложения</h2>
                    <div className="intro-sequence [--intro-start:100ms] project-grid">
                        {projects.MAIN.map((project) => (
                            <ProjectCard key={project.title} {...project} />
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="intro-item [--intro-start:65ms] text-xl font-semibold tracking-tight text-white/75 sm:text-2xl">Инструменты разработки</h2>
                    <div className="intro-sequence [--intro-start:100ms] project-grid">
                        {projects.TOOLS.map((project) => (
                            <ProjectCard key={project.title} {...project} />
                        ))}
                    </div>
                </div>

                <Develop/>
            </div>
        </main>
    );
}
