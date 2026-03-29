import HttpClient from "../../data/HttpClient.js";
const form = document.querySelector("form");
const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const result = await new HttpClient("admissions").add(data);
    form.reset();
};
form.addEventListener("submit", handleSubmit);
//# sourceMappingURL=signup.js.map