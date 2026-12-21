import {renderItems} from "./list-renderer.js";
import {postItems, deleteItems, putItems} from "./api-services.js";

const bookEndPoint: END_POINT = "books"
let editingId: string | null = null
let deletingId: string | null = null

const ulItem = document.getElementById("ul-books")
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

renderItems(bookEndPoint).then()


yesBtn?.addEventListener("click", async event => {
    if (!deletingId) return
    removeDialog.close()
    const success = await deleteItems(bookEndPoint, deletingId)
    if (success) {
        await renderItems(bookEndPoint)
    }
    deletingId = null
})
noBtn?.addEventListener("click", event => {
    removeDialog.close()
    deletingId = null
})
saveChangesBtn?.addEventListener("click", async event => {
    if (!editingId) return
    const success = await putItems(bookEndPoint, editingId, titleInput.value, catInput.value)
    if (success) {
        await renderItems(bookEndPoint)
    }
    addFormDialog.close()

    saveChangesBtn.replaceWith(submitBtn)
    editingId = null
})
closeBtn?.addEventListener("click", event => {
    titleInput.value = ""
    catInput.value = ""
    addFormDialog?.close()
    editingId = null
})


form?.addEventListener("submit", async event => {
    event.preventDefault()
    addFormDialog?.close()
    const success = await postItems(bookEndPoint, titleInput.value, catInput.value)
    if (success) {
        await renderItems(bookEndPoint)
    }
    titleInput.value = ""
    catInput.value = ""
})


ulItem?.addEventListener("click", async event => {

    console.log("OPENED")

    if (!(event.target instanceof Element)) return

    const btn = event.target.closest("button")

    if (!btn || !ulItem.contains(btn)) return

    const liRow = btn.closest("li")
    if (!liRow) return

    if (btn.dataset.action === "remove") {
        deletingId = liRow?.dataset.id ?? null
        removeDialog.showModal()
    }

    if (btn.dataset.action === "edit") {
        editingId = liRow?.dataset.id ?? null
        addFormDialog.showModal()
        submitBtn?.replaceWith(saveChangesBtn)
        titleInput.value = liRow?.children[0]?.children[1]?.textContent ?? ""
        catInput.value = liRow?.children[1]?.textContent ?? ""
    }
})

