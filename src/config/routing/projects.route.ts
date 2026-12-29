import { images } from "./images.route";
import { links } from "./links.route";
import type { ProjectCardProps } from "../types/components.types";
import { pages } from "./pages.rourte";

export const notterProjects: ProjectCardProps[] = [
    {
        title: "Notter",
        description: "Пишите заметки и редактируйте их вместе с командой.",
        logo: images.LOGO.NOTTER,
        image: images.PREVIEW.NOTTER,
        link: links.NOTTER,
        action: "Открыть Notter"
    },
    {
        title: "Notter ToDo",
        description: "Распределяйте задачи и следите за прогрессом команды.",
        logo: images.LOGO.TODO,
        image: images.PREVIEW.TODO,
        link: links.TODO_NOTTER,
        action: "Открыть ToDo"
    },
    {
        title: "Notter Media",
        description: "Публикуйте свои заметки и читайте других авторов.",
        logo: images.LOGO.MEDIA,
        image: images.PREVIEW.MEDIA,
        action: "В разработке"
    }
];

export const projects = [
    { title: 'Notter', icon: images.ICON.NOTTER, href: pages.PROJECTS },
    { title: 'Qual Cloud', icon: images.ICON.QUALCLOUD, href: '#qualcloud' },
    { title: 'shrtl://', icon: images.ICON.SHRTL, href: '#shrtl' },
    { title: 'InAPI', icon: images.ICON.INAPI, href: '#inapi' },
    { title: 'InSDL', icon: images.ICON.INSDL, href: '#insdl' },
    { title: 'Omi', icon: images.ICON.OMI, href: '#omi' },
];

export const sections = [
    { title: 'О нас', href: pages.ABOUT },
    { title: 'Qual ID', href: pages.QUAL_ID },
    ...projects,
    { title: 'Status', href: pages.STATUS },
];
