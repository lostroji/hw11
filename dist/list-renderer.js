import { getItems } from "./api-services.js";
const ulItem = document.getElementById("ul-books");
export async function renderItems(endPoint) {
    const itemList = await getItems(endPoint) ?? [];
    itemList.forEach(item => {
        // li for each item and div for buttons
        const li = document.createElement("li");
        li.className = "li-style";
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
            catOrNumSpan.innerText = item.price.toString(); // trip item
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
//# sourceMappingURL=list-renderer.js.map