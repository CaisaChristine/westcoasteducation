import HttpClient from "../../data/HttpClient.js";
import { Admission } from "../../models/admissions.js";

const form = document.querySelector<HTMLFormElement>("form");

const handleSubmit = async(e: SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(form!);

    const data = Object.fromEntries(formData.entries()) as Admission;
    const result = await new HttpClient<Admission>("admissions").add(data);
    form!.reset();

}

form!.addEventListener("submit", handleSubmit);