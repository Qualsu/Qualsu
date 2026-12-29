import { images } from "./images.route";
import { links } from "./links.route";
import type { ProjectCardProps } from "../types/components.types";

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
