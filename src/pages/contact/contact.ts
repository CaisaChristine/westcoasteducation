import HttpClient from "../../data/HttpClient.js";
import { Post } from "../../models/post.js";

const form = document.querySelector("form");

const initApp = () => {};


const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(form!);
    
    const data = Object.fromEntries(formData.entries()) as Post;
    const result = await new HttpClient<Post>("posts").add(data);
    form!.reset();
}

form!.addEventListener("submit", handleSubmit);
document.addEventListener("DOMContentLoaded", initApp);