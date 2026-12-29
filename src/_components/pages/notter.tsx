import { images } from "../../config/routing/images.route";
import { pages } from "../../config/routing/pages.rourte";
import { notterProjects } from "../../config/routing/projects.route";
import { ProjectCard } from "../card";

export default function Notter() {
    return (
        <section id={pages.IDS.PROJECTS} className="flex min-h-screen items-center bg-radial-[at_50%_45%] from-[#392b15] via-[#20190d] to-[#110e08] pt-24 pb-16">
            <div className="mx-auto w-5/6">
                <h2 className="mb-10">
                    <img src={images.LOGO.NOTTER} alt="Notter" className="mx-auto h-[5vw]" />
                </h2>
                <div className="grid grid-cols-3 gap-6">
                    {notterProjects.map(project => <ProjectCard key={project.title} {...project} />)}
                </div>
            </div>
        </section>
    );
}
