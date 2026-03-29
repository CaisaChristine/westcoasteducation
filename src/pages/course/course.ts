import HttpClient from "../../data/HttpClient.js";
import { createDisplayCourse, createHeader } from "../../scripts/dom.js";
import { Course } from "../../models/course.js";
import { HeadingEnums } from "../../models/enums.js";

const spinner = document.querySelector("#spinner");

const main = document.querySelector("main");
const courseDetails = document.querySelector("#course-details");
//const pageTitle = document.querySelector("#page-title");

const initApp = async () => {
    try {
    spinner && spinner.classList.add("loader");
    const courseId = location.search.split("=")[1];
    const course = await loadCourse(courseId);
    
    course && createPageHeader(course);
    course && createDisplayCourse(course); 
    spinner && spinner.classList.remove("loader");   
} catch(error) {
   createPageHeader("Hittar ingenting");
}
}

const loadCourse = async (id: number | string): Promise<Course> => {
    return await new HttpClient<Course>("courses").find(id);
}

const createPageHeader = async (data: Course | string) => {
    const pageHeader: HTMLElement | null = document.querySelector("main");

    pageHeader && (typeof data === "string"
    ? pageHeader.prepend(createHeader(data, HeadingEnums.H1, "page-title"))
    : pageHeader.prepend(createHeader(`${data.title}`, HeadingEnums.H1, "page-title")));
}

document.addEventListener("DOMContentLoaded", initApp);