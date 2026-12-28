import type { ProjectCardProps } from "../config/types/components.types";

const buttonClass = "primary-button project-card-button w-full";

export function ProjectCard({ title, description, image, link, logo, titleClass, logoClass = "w-16 sm:w-22", freaze = false, buttonDisabled = false, buttonText = "Перейти" }: ProjectCardProps) {
    return (
        <div className="group surface-panel relative flex min-h-88 flex-col overflow-hidden rounded-[1.5rem] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:min-h-96">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-35 transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${image})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/80"></div>

            <div className="relative flex flex-1 flex-col gap-6 p-6 sm:p-7">
                <div className="intro-sequence [--intro-start:115ms] flex flex-col gap-4">
                    <img src={logo} alt="Logo" className={`${logoClass} h-16 object-contain sm:h-22`}/>
                    <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${titleClass}`}>
                        {freaze && <span className="mr-1 text-cyan-300 hover:cursor-default" title="Проект заморожен">❄</span>}
                        {title}
                    </h2>
                    <p className="text-base text-white/80 sm:text-lg">{description}</p>
                </div>

                <div className="intro-item [--intro-start:220ms] mt-auto">
                    {buttonDisabled ? (
                        <button disabled className={`${buttonClass} cursor-not-allowed opacity-50`}>
                            {buttonText}
                        </button>
                    ) : (
                        <a href={link} className={buttonClass}>
                            {buttonText}
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
