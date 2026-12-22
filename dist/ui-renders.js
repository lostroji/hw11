import { getItems } from "./api-services.js";
export const status = { state: "idle" };
const ulItem = document.getElementById("ul-books");
const loadingDiv = document.getElementById("loading-div");
const reportP = document.getElementById("report-p");
const retryBtn = document.getElementById("retry-btn");
// Rendering the whole list of items
export async function renderItems(endPoint) {
    const itemList = await getItems(endPoint) ?? [];
    ulItem?.replaceChildren();
    itemList.forEach(item => {
        // li for each item and div for buttons
        const li = document.createElement("li");
        li.className = "li-style";
        li.dataset.id = item.id;
        const textDiv = document.createElement("div");
        textDiv.className = "text-div-style";
        const btnDiv = document.createElement("div");
        btnDiv.className = "btn-div-style";
        const idSpan = document.createElement("span");
        idSpan.innerText = item.id;
        idSpan.className = "id-span-style";
        const titleP = document.createElement("p");
        titleP.innerText = item.title;
        titleP.className = "title-p-style";
        const catOrNumDiv = document.createElement("div");
        catOrNumDiv.className = "category-div-style";
        const catOrNumSpan = document.createElement("span");
        catOrNumSpan.className = "cat-or-num-span-style";
        if ("category" in item) {
            catOrNumSpan.innerText = item.category; // book item
        }
        else if ("price" in item) {
            catOrNumSpan.innerText = item.price.toString() + "$ dollar"; // trip item
        }
        else if ("capacity" in item) {
            catOrNumSpan.innerText = item.capacity.toString(); // room item
        }
        // edit and delete button for each li
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.dataset.action = "edit";
        editBtn.className = "btn edit-btn";
        const removeBtn = document.createElement("button");
        removeBtn.innerText = "Remove";
        removeBtn.dataset.action = "remove";
        removeBtn.className = "btn remove-btn";
        btnDiv.append(editBtn, removeBtn);
        catOrNumDiv.append(catOrNumSpan);
        textDiv.append(idSpan, titleP);
        li.append(textDiv, catOrNumDiv, btnDiv);
        ulItem?.append(li);
    });
}
// UI handlers for each status
function loadingStatusHandler(status) {
    if (!loadingDiv)
        return;
    if (status.state === "loading") {
        loadingDiv.style.visibility = "visible";
    }
    else {
        loadingDiv.style.visibility = "hidden";
    }
}
export function handleStatus(status) {
    loadingStatusHandler(status);
    if (!reportP || !retryBtn)
        return;
    if (status.state === "success") {
        reportP.innerText = "Successful!";
        reportP.style.visibility = "visible";
        reportP.style.backgroundColor = "#c8ffd9";
        reportP.style.color = "#0c9a9a";
        retryBtn.style.visibility = "hidden";
    }
    else if (status.state === "empty") {
        reportP.innerText = "The list is empty!";
        reportP.style.backgroundColor = "#ffdddd";
        reportP.style.color = "#9a0c0c";
        reportP.style.visibility = "visible";
        retryBtn.style.visibility = "hidden";
    }
    else if (status.state === "error") {
        reportP.innerText = "Error!";
        reportP.style.backgroundColor = "#ffdddd";
        reportP.style.color = "#9a0c0c";
        reportP.style.visibility = "visible";
        retryBtn.style.visibility = "visible";
    }
}
export function retryFetchData(endPoint) {
    retryBtn?.addEventListener("click", async (event) => {
        await renderItems(endPoint);
    });
}
//# sourceMappingURL=ui-renders.js.map