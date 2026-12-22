import {renderItems, retryFetchData} from "./ui-renders.js";
import {
    formListenerSetup,
    confirmationsBtnListeners,
    submitAddFormBtnListeners,
    ulDelegation,
    addModeSetup
} from "./ui-listeners.js";

const bookEndPoint: END_POINT = "books"

const ulItem = document.getElementById("ul-books")
const addBtn = document.getElementById("add-btn")
const addFormDialog = document.getElementById("add-form-dialog") as HTMLDialogElement
const closeBtn = document.getElementById("close-btn")
const form = document.getElementById("form")
const titleInput = document.getElementById("title-input") as HTMLInputElement
const catInput = document.getElementById("cat-input") as HTMLInputElement
const submitBtn = document.getElementById("submit-btn") as HTMLElement
const removeDialog = document.getElementById("remove-dialog") as HTMLDialogElement
const yesBtn = document.getElementById("yes-btn")
const noBtn = document.getElementById("no-btn")

const saveChangesBtn = document.createElement("button")
saveChangesBtn.innerText = "Save changes"
saveChangesBtn.className = "add-btn"
saveChangesBtn.dataset.action = "save-changes"
saveChangesBtn.type = "button"

retryFetchData(bookEndPoint)

renderItems(bookEndPoint).then()

confirmationsBtnListeners(bookEndPoint, yesBtn, noBtn, removeDialog)

formListenerSetup(bookEndPoint, form, addFormDialog, titleInput, catInput)

submitAddFormBtnListeners(bookEndPoint, saveChangesBtn, titleInput, catInput, addFormDialog, submitBtn, closeBtn)

ulDelegation(bookEndPoint, ulItem, removeDialog, addFormDialog, submitBtn, saveChangesBtn, titleInput, catInput)

addModeSetup(addBtn, titleInput, catInput, submitBtn, saveChangesBtn)