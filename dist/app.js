import { renderItems } from "./list-renderer.js";
import { postItems, deleteItems, putItems } from "./api-services.js";
const status = { state: "idle" };
const bookEndPoint = "books";
let id = null;
const ulItem = document.getElementById("ul-books");
const addBtn = document.getElementById("add-btn");
const addFormDialog = document.getElementById("add-form-dialog");
const closeBtn = document.getElementById("close-btn");
const form = document.getElementById("form");
const titleInput = document.getElementById("title-input");
const catInput = document.getElementById("cat-input");
const submitBtn = document.getElementById("submit-btn");
const removeDialog = document.getElementById("remove-dialog");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const saveChangesBtn = document.createElement("button");
saveChangesBtn.innerText = "Save changes";
saveChangesBtn.className = "add-btn";
saveChangesBtn.dataset.action = "save-changes";
saveChangesBtn.type = "button";
renderItems(bookEndPoint).then();
yesBtn?.addEventListener("click", async (event) => {
    if (!id)
        return;
    removeDialog.close();
    const success = await deleteItems(bookEndPoint, id);
    if (success) {
        await renderItems(bookEndPoint);
    }
    id = null;
});
noBtn?.addEventListener("click", event => {
    removeDialog.close();
    id = null;
});
saveChangesBtn?.addEventListener("click", async (event) => {
    if (!id)
        return;
    const success = await putItems(bookEndPoint, id, titleInput.value, catInput.value);
    if (success) {
        await renderItems(bookEndPoint);
    }
    addFormDialog.close();
    saveChangesBtn.replaceWith(submitBtn);
    id = null;
});
closeBtn?.addEventListener("click", event => {
    titleInput.value = "";
    catInput.value = "";
    addFormDialog?.close();
    id = null;
});
form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    addFormDialog?.close();
    const success = await postItems(bookEndPoint, titleInput.value, catInput.value);
    if (success) {
        await renderItems(bookEndPoint);
    }
    titleInput.value = "";
    catInput.value = "";
});
ulItem?.addEventListener("click", async (event) => {
    console.log("OPENED");
    if (!(event.target instanceof Element))
        return;
    const btn = event.target.closest("button");
    if (!btn || !ulItem.contains(btn))
        return;
    const liRow = btn.closest("li");
    if (!liRow)
        return;
    if (btn.dataset.action === "remove") {
        id = liRow?.dataset.id ?? null;
        removeDialog.showModal();
    }
    if (btn.dataset.action === "edit") {
        id = liRow?.dataset.id ?? null;
        addFormDialog.showModal();
        submitBtn?.replaceWith(saveChangesBtn);
        titleInput.value = liRow?.children[0]?.children[1]?.textContent ?? "";
        catInput.value = liRow?.children[1]?.textContent ?? "";
    }
});
//# sourceMappingURL=app.js.map