import { Course } from "../models/course.js";
import { HeadingEnums } from "../models/enums.js";

export const createCard = (): HTMLElement => {
    const card = document.createElement("section");
    card.classList.add("card");
    return card;
}

export const createImage = (imageUrl: string, id: string | number): HTMLImageElement => {
    const image = document.createElement("img");
    image.setAttribute("src", imageUrl);
    image.setAttribute("id", id.toString());
    return image;
}

export const createSpan = (text: string, className: string): HTMLSpanElement => {
    const span = document.createElement("span");
    span.textContent = text;
    span.classList.add(className);
    return span;
}

export const createHeader = (text: string, headerType: HeadingEnums, classes: string): HTMLHeadElement => {
    const header = document.createElement(headerType);
    header.setAttribute("class", classes);
    header.textContent = text;
    return header;
}

export const addImageCLickHandler = (images: HTMLImageElement[], url: string) => {
    images.forEach((image) => {
        const id = image.getAttribute("id");
        image.addEventListener("click", () => {
            location.href = url + "?id=" + id;
        })
    });
}

export const createDisplayCourse = (course: Course) => {
    const details: HTMLElement | null = document.querySelector("#course-details");

    if (details) {
    details.innerHTML = `
    <a class="goBack" href="../selection/selection.html">
        <i class="fa-regular fa-arrow-left-long">
        </i>Tillbaka till översikten</a>

    <div class="card">    
        <div class="course-img">
            <img src="${course.imageUrl}" alt="${course.title}">
        </div>
        <div class="course-info-area">
            <h2>${course.title}</h2>
            <div>
                <span>Kursnummer: </span>
                <span>${course.number}</span>
            </div>
            <div>
                <span>Kurslängd: </span>
                <span>${course.duration}</span>
            </div>
            <div>
                <span>Kursdatum: </span>
                <span>${course.start} - ${course.examination}</span>
            </div>
            <div>
                <span>Undervisningsform: </span>
                <span>${course.location}</span>
            </div>
            <div>
                <span>Kostnad: </span>
                <span>${course.price}</span>
            </div>
            <h3>Kursinformation</h3>
            <div class="description">${course.description}</div>
            </div>
            <div class="btn-book-corse">
                <a href="../signup/signup.html"><button>Boka Inhouse</button></a>
                <a href="../signup/signup.html"><button>Boka Distans</button></a>
            </div>
        </div>
    `
}}