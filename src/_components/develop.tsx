import { ProjectCard } from "./card";
import { projects } from "../config/routing/projects.route";
import { pages } from "../config/routing/pages.rourte";

export default function Develop() {
    return (
        <section className="flex flex-col gap-4" id={pages.IDS.DEVELOPMENT}>
            <h2 className="intro-item [--intro-start:65ms] text-xl font-semibold tracking-tight text-white/75 sm:text-2xl">В разработке</h2>
            <div className="intro-sequence [--intro-start:100ms] project-grid">
                {projects.DEVELOP.map((project) => (
                    <ProjectCard key={project.title} buttonDisabled={true} buttonText="В разработке..." {...project} />
                ))}
            </div>
        </section>
    );
}
