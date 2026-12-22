import { deleteItems, postItems, putItems } from "./api-services.js";
import { renderItems, retryFetchData } from "./ui-renders.js";
const ulItem = document.getElementById("ul-books");
const form = document.getElementById("form");
const titleInput = document.getElementById("title-input");
const catInput = document.getElementById("cat-input");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const addBtn = document.getElementById("add-btn");
const closeBtn = document.getElementById("close-btn");
const saveChangesBtn = document.createElement("button");
const submitBtn = document.getElementById("submit-btn");
saveChangesBtn.innerText = "Save changes";
saveChangesBtn.className = "add-btn";
saveChangesBtn.dataset.action = "save-changes";
saveChangesBtn.type = "button";
const removeDialog = document.getElementById("remove-dialog");
const addFormDialog = document.getElementById("add-form-dialog");
let deletingId = null;
let editingId = null;
export function ulDelegation(endPoint) {
    ulItem?.addEventListener("click", async (event) => {
        if (!(event.target instanceof Element))
            return;
        const btn = event.target.closest("button");
        if (!btn || !ulItem.contains(btn))
            return;
        const liRow = btn.closest("li");
        if (!liRow)
            return;
        if (btn.dataset.action === "remove") {
            deletingId = liRow?.dataset.id ?? null;
            removeDialog.showModal();
        }
        if (btn.dataset.action === "edit") {
            editingId = liRow?.dataset.id ?? null;
            titleInput.value = liRow?.children[0]?.children[1]?.textContent ?? "";
            if (endPoint === "books" || endPoint === "rooms") {
                catInput.value = liRow?.children[1]?.textContent ?? "";
            }
            else if (endPoint === "trips") {
                catInput.value = liRow?.children[1]?.textContent.split("$")[0] ?? "";
            }
            addFormDialog.showModal();
            submitBtn?.replaceWith(saveChangesBtn);
        }
    });
}
export function submitAddFormBtnListeners(endPoint) {
    let success;
    saveChangesBtn?.addEventListener("click", async (event) => {
        if (!editingId || !submitBtn)
            return;
        if (endPoint === "books") {
            success = await putItems(endPoint, editingId, titleInput.value, catInput.value);
        }
        else if (endPoint === "trips") {
            success = await putItems(endPoint, editingId, titleInput.value, undefined, Number(catInput.value));
        }
        else if (endPoint === "rooms") {
            success = await putItems(endPoint, editingId, titleInput.value, undefined, undefined, Number(catInput.value));
        }
        if (success) {
            await renderItems(endPoint);
        }
        addFormDialog.close();
        saveChangesBtn.replaceWith(submitBtn);
        editingId = null;
    });
    closeBtn?.addEventListener("click", event => {
        if (!submitBtn)
            return;
        saveChangesBtn.replaceWith(submitBtn);
        titleInput.value = "";
        catInput.value = "";
        addFormDialog?.close();
        editingId = null;
    });
}
export function confirmationsBtnListeners(endpoint) {
    yesBtn?.addEventListener("click", async (event) => {
        if (!deletingId)
            return;
        removeDialog.close();
        const success = await deleteItems(endpoint, deletingId);
        if (success) {
            await renderItems(endpoint);
        }
        deletingId = null;
    });
    noBtn?.addEventListener("click", event => {
        removeDialog.close();
        deletingId = null;
    });
}
export function formListenerSetup(endPoint) {
    let success;
    form?.addEventListener("submit", async (event) => {
        event.preventDefault();
        addFormDialog?.close();
        if (endPoint === "books") {
            success = await postItems(endPoint, titleInput.value, catInput.value);
        }
        else if (endPoint === "trips") {
            success = await postItems(endPoint, titleInput.value, undefined, Number(catInput.value));
        }
        else if (endPoint === "rooms") {
            success = await postItems(endPoint, titleInput.value, undefined, undefined, Number(catInput.value));
        }
        if (success) {
            await renderItems(endPoint);
        }
        titleInput.value = "";
        catInput.value = "";
    });
}
export function addModeSetup() {
    if (!submitBtn)
        return;
    addBtn?.addEventListener("click", () => {
        titleInput.value = "";
        catInput.value = "";
        saveChangesBtn.replaceWith(submitBtn);
        editingId = null;
    });
}
//# sourceMappingURL=ui-listeners.js.map