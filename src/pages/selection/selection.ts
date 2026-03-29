import HttpClient from "../../data/HttpClient.js";
// import { courses } from "../../data/course-data.js";
import { createCard, createImage, createSpan, addImageCLickHandler } from "../../scripts/dom.js";
import { Course } from "../../models/course.js";


const selection = document.querySelector("#course-selection");
const spinner = document.querySelector("#spinner");

const initApp = async () => {
    try {
    spinner && spinner.classList.add("loader");
    displayCourses(await new HttpClient<Course[]>("courses").listAll());
    spinner && spinner.classList.remove("loader");   
} catch (error) {
    console.error(error);
}
}

const displayCourses = (courses: Course[]) => {
    courses.map((course: Course) => {
        console.log("text", course.id);
        const card: HTMLElement = createCard();
        const image: HTMLImageElement = createImage(course.imageUrl, course.id);
        const info: HTMLSpanElement = createSpan(`${course.title}`, "image-info");

        card.appendChild(image);
        card.appendChild(info);
        if(selection) {
        selection.appendChild(card);

        const images: HTMLImageElement[] = [...document.querySelectorAll(".card img")] as HTMLImageElement[];
        addImageCLickHandler(images, "../course/course-details.html");
        }
    })
}

document.addEventListener("DOMContentLoaded", initApp);