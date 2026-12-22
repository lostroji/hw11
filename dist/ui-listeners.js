import { deleteItems, postItems, putItems } from "./api-services.js";
import { renderItems } from "./ui-renders.js";
let deletingId = null;
let editingId = null;
export function ulDelegation(endPoint, ulItem, removeDialog, addFormDialog, submitBtn, saveChangesBtn, titleInput, catInput) {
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
            if (endPoint === "books") {
                catInput.value = liRow?.children[1]?.textContent ?? "";
            }
            else if (endPoint === "trips") {
                catInput.value = liRow?.children[1]?.textContent.split("$")[0] ?? "";
            }
            else if (endPoint === "rooms") {
            }
            addFormDialog.showModal();
            submitBtn?.replaceWith(saveChangesBtn);
        }
    });
}
export function submitAddFormBtnListeners(endPoint, saveChangesBtn, titleInput, catInput, addFormDialog, submitBtn, closeBtn) {
    let success;
    saveChangesBtn?.addEventListener("click", async (event) => {
        if (!editingId)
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
        saveChangesBtn.replaceWith(submitBtn);
        titleInput.value = "";
        catInput.value = "";
        addFormDialog?.close();
        editingId = null;
    });
}
export function confirmationsBtnListeners(endpoint, yesBtn, noBtn, removeDialog) {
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
export function formListenerSetup(endPoint, form, addFormDialog, titleInput, catInput) {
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
export function addModeSetup(addBtn, titleInput, catInput, submitBtn, saveChangesBtn) {
    addBtn?.addEventListener("click", () => {
        titleInput.value = "";
        catInput.value = "";
        saveChangesBtn.replaceWith(submitBtn);
        editingId = null;
    });
}
//# sourceMappingURL=ui-listeners.js.map