import { remaining, total, done } from "../dom/elements.js";

export function renderStats(stats){
    total.textContent = stats.total
    remaining.textContent = stats.remaining
    done.textContent = stats.done
}
