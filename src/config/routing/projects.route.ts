import { links } from "./links.route";
import { images } from "./images.route";
import { pages } from "./pages.rourte";

export const projects = {
    MAIN: [
        {
            title: "Notter",
            description: "Приложение для заметок и командной работы с текстом",
            image: images.PREVIEW.NOTTER,
            link: links.NOTTER,
            logo: images.LOGO.NOTTER
        },
        {
            title: "Notter ToDo",
            description: "Приложение для списков дел и командной организации",
            image: images.PREVIEW.TODO,
            link: links.TODO_NOTTER,
            logo: images.LOGO.TODO
        },
        {
            title: "Shrtl://",
            description: "Сократитель ссылок и быстрый шейринг файлов",
            image: images.PREVIEW.SHRTL,
            link: links.SHRTL,
            logo: images.LOGO.SHRTL
        },
        {
            title: "Qual Cloud",
            description: "Облачное файловое хранилище",
            image: images.PREVIEW.QUALCLOUD,
            link: links.QUALCLOUD,
            logo: images.LOGO.QUALCLOUD
        },
    ],
    TOOLS: [
        {
            title: "InSDL",
            description: "C++ Фреймворк для SDL3",
            image: images.PREVIEW.INSDL,
            link: links.INSDL,
            logo: images.LOGO.INSDL
        },
        {
            title: "InAPI",
            description: "С++ библиотека для HTTP приложений с FastAPI-подобным синтаксисом",
            image: images.PREVIEW.INAPI,
            link: links.INAPI,
            logo: images.LOGO.INAPI
        },
        {
            title: "Omi",
            description: "Интерпретируемый язык программирования",
            image: images.PREVIEW.OMI,
            link: links.OMI,
            logo: images.LOGO.OMI
        }
    ],
    DEVELOP: [
        {
            title: "Notter Media",
            description: "Лента публичных заметок Notter",
            image: images.PREVIEW.MEDIA,
            link: pages.ROOT,
            logo: images.LOGO.MEDIA
        }
    ]
}
