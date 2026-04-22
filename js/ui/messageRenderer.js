import { message } from "../dom/elements.js";

export function setMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError)
}