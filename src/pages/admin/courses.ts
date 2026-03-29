import HttpClient from "../../data/HttpClient.js";
import { Course } from "../../models/course.js";

const form = document.querySelector("form");

const initApp = () => {}

const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(form!);
    
    const data = Object.fromEntries(formData.entries()) as unknown as Course;
    const result = await new HttpClient<Course>("courses").add(data);
    form!.reset();
}

form!.addEventListener("submit", handleSubmit);
document.addEventListener("DOMContentLoaded", initApp);

document.addEventListener("DOMContentLoaded", initApp);