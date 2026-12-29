import { images } from "../../config/routing/images.route";
import { pages } from "../../config/routing/pages.rourte";
import { notterProjects } from "../../config/routing/projects.route";
import { ProjectCard } from "../card";

export default function Notter() {
    return (
        <section id={pages.IDS.PROJECTS} className="flex min-h-screen items-center bg-radial-[at_50%_45%] from-[#392b15] via-[#20190d] to-[#110e08] pt-[clamp(5rem,13.4dvh,6rem)] pb-[min(4rem,8dvh)]">
            <div className="mx-auto w-5/6 max-w-[150dvh]">
                <h2 className="mb-[min(2.5rem,5dvh)]">
                    <img src={images.LOGO.NOTTER} alt="Notter" className="mx-auto h-[min(5vw,9dvh)]" />
                </h2>
                <div className="grid grid-cols-3 gap-6">
                    {notterProjects.map(project => <ProjectCard key={project.title} {...project} />)}
                </div>
            </div>
        </section>
    );
}
