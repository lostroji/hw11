import {deleteItems, postItems, putItems} from "./api-services.js";
import {renderItems} from "./ui-renders.js";

let deletingId: string | null = null
let editingId: string | null = null

export function ulDelegation(endPoint: END_POINT, ulItem: HTMLElement | null, removeDialog: HTMLDialogElement, addFormDialog: HTMLDialogElement, submitBtn: HTMLElement, saveChangesBtn: HTMLElement, titleInput: HTMLInputElement, catInput: HTMLInputElement) {
    ulItem?.addEventListener("click", async event => {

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
            titleInput.value = liRow?.children[0]?.children[1]?.textContent ?? ""
            if (endPoint === "books") {
                catInput.value = liRow?.children[1]?.textContent ?? ""
            } else if (endPoint === "trips") {
                catInput.value = liRow?.children[1]?.textContent.split("$")[0] ?? ""
            } else if (endPoint === "rooms") {

            }
            addFormDialog.showModal()
            submitBtn?.replaceWith(saveChangesBtn)
        }
    })

}

export function submitAddFormBtnListeners(endPoint: END_POINT, saveChangesBtn: HTMLElement, titleInput: HTMLInputElement, catInput: HTMLInputElement, addFormDialog: HTMLDialogElement, submitBtn: HTMLElement, closeBtn: HTMLElement | null) {
    let success: boolean
    saveChangesBtn?.addEventListener("click", async event => {
        if (!editingId) return

        if (endPoint === "books") {
            success = await putItems(endPoint, editingId, titleInput.value, catInput.value)
        } else if (endPoint === "trips") {
            success = await putItems(endPoint, editingId, titleInput.value, undefined, Number(catInput.value))
        } else if (endPoint === "rooms") {
            success = await putItems(endPoint, editingId, titleInput.value, undefined, undefined, Number(catInput.value))
        }
        if (success) {
            await renderItems(endPoint)
        }
        addFormDialog.close()

        saveChangesBtn.replaceWith(submitBtn)
        editingId = null
    })
    closeBtn?.addEventListener("click", event => {
        saveChangesBtn.replaceWith(submitBtn)
        titleInput.value = ""
        catInput.value = ""
        addFormDialog?.close()
        editingId = null
    })
}


export function confirmationsBtnListeners(endpoint: END_POINT, yesBtn: HTMLElement | null, noBtn: HTMLElement | null, removeDialog: HTMLDialogElement) {
    yesBtn?.addEventListener("click", async event => {
        if (!deletingId) return
        removeDialog.close()
        const success = await deleteItems(endpoint, deletingId)
        if (success) {
            await renderItems(endpoint)
        }
        deletingId = null
    })
    noBtn?.addEventListener("click", event => {
        removeDialog.close()
        deletingId = null
    })

}

export function formListenerSetup(endPoint: END_POINT, form: HTMLElement | null, addFormDialog: HTMLDialogElement, titleInput: HTMLInputElement, catInput: HTMLInputElement) {

    let success: boolean
    form?.addEventListener("submit", async event => {
        event.preventDefault()
        addFormDialog?.close()

        if (endPoint === "books") {
            success = await postItems(endPoint, titleInput.value, catInput.value)
        } else if (endPoint === "trips") {
            success = await postItems(endPoint, titleInput.value, undefined, Number(catInput.value))
        } else if (endPoint === "rooms") {
            success = await postItems(endPoint, titleInput.value, undefined, undefined, Number(catInput.value))
        }

        if (success) {
            await renderItems(endPoint)
        }
        titleInput.value = ""
        catInput.value = ""
    })

}

export function addModeSetup(
    addBtn: HTMLElement | null,
    titleInput: HTMLInputElement,
    catInput: HTMLInputElement,
    submitBtn: HTMLElement,
    saveChangesBtn: HTMLElement
) {
    addBtn?.addEventListener("click", () => {
        titleInput.value = ""
        catInput.value = ""
        saveChangesBtn.replaceWith(submitBtn)
        editingId = null
    })
}