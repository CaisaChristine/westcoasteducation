import HttpClient from "../../data/HttpClient.js";
// import { courses } from "../../data/course-data.js";
import { createCard, createImage, createSpan, addImageCLickHandler } from "../../scripts/dom.js";
const selection = document.querySelector("#course-selection");
const spinner = document.querySelector("#spinner");
const initApp = async () => {
    try {
        spinner && spinner.classList.add("loader");
        displayCourses(await new HttpClient("courses").listAll());
        spinner && spinner.classList.remove("loader");
    }
    catch (error) {
        console.error(error);
    }
};
const displayCourses = (courses) => {
    courses.map((course) => {
        console.log("text", course.id);
        const card = createCard();
        const image = createImage(course.imageUrl, course.id);
        const info = createSpan(`${course.title}`, "image-info");
        card.appendChild(image);
        card.appendChild(info);
        if (selection) {
            selection.appendChild(card);
            const images = [...document.querySelectorAll(".card img")];
            addImageCLickHandler(images, "../course/course-details.html");
        }
    });
};
document.addEventListener("DOMContentLoaded", initApp);
//# sourceMappingURL=selection.js.map