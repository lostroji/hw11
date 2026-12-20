import { renderItems } from "./list-renderer.js";
const status = { state: "idle" };
const ulItem = document.getElementById("ul-books");
const addBtn = document.getElementById("add-btn");
const addFormDialog = document.getElementById("add-form-dialog");
const closeBtn = document.getElementById("close-btn");
renderItems("books").then();
closeBtn?.addEventListener("click", event => {
    addFormDialog?.close();
});
//# sourceMappingURL=app.js.map