import { modalText, confirmModal, confirmDeleteBtn } from "../dom/elements.js"

let pendingDeleteAction = null

let lastFocusElement = null

// Ouvre la modale avec un message et l'action à confirmer
export function openModal(text, onConfirm) {
    modalText.textContent = text
    pendingDeleteAction = onConfirm
    lastFocusElement = document.activeElement
    confirmModal.classList.add("open")
    confirmModal.setAttribute("aria-hidden", "false")
    confirmDeleteBtn.focus()
}

export function confirmPendingAction() {
    if (typeof pendingDeleteAction === "function") {
        pendingDeleteAction()
    }
}

// Ferme la modale et réinitialise l'action en attente
// export function closeModal() {
//     confirmModal.classList.remove("open")
//     confirmModal.setAttribute("aria-hidden", "true")
//     pendingDeleteAction = null
// }

export function closeModal(){
    if (lastFocusElement && document.contains(lastFocusElement)) {
        lastFocusElement.focus()
    } else {
        document.body.focus()
    }
    requestAnimationFrame(()=>{
        confirmModal.classList.remove("open")
        confirmModal.setAttribute("aria-hidden", "true")
        pendingDeleteAction = null
    })
}