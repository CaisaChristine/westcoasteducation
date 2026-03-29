import HttpClient from "../../data/HttpClient.js";
const form = document.querySelector("form");
const initApp = () => { };
const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const result = await new HttpClient("posts").add(data);
    form.reset();
};
form.addEventListener("submit", handleSubmit);
document.addEventListener("DOMContentLoaded", initApp);
//# sourceMappingURL=contact.js.map