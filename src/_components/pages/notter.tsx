import { images } from "../../config/routing/images.route";
import { pages } from "../../config/routing/pages.rourte";
import { notterProjects } from "../../config/routing/projects.route";
import { ProjectCard } from "../card";

export default function Notter() {
    return (
        <section id={pages.IDS.PROJECTS} className="flex min-h-dvh items-center bg-radial-[at_50%_45%] from-[#392b15] via-[#20190d] to-[#110e08] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pb-12">
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:w-5/6 lg:px-0">
                <h2 className="mb-6 lg:mb-8 xl:mb-10">
                    <img src={images.LOGO.NOTTER} alt="Notter" className="mx-auto h-12 sm:h-16 xl:h-20" />
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
                    {notterProjects.map(project => <ProjectCard key={project.title} {...project} />)}
                </div>
            </div>
        </section>
    );
}
