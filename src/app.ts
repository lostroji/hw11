const BASE_URL = "https://books-api.y55.ir"
const status: STATUS = {state: "idle"}

const ulItem = document.getElementById("ul-books")


function responseTest(response: Response) {
    if (!response.ok) {
        status.state = "error"
        if (response.status >= 400 && response.status < 499) {
            throw new Error(`Error from server ${response.statusText}`)
        } else if (response.status >= 500) {
            throw new Error(`Error from client ${response.statusText}`)
        }
    }
}

async function getItems<T extends All>(endPoint: END_POINT) {

    try {
        status.state = "loading"
        const response = await fetch(BASE_URL + "/api/" + endPoint)
        responseTest(response)
        const data: { items: T[] } = await response.json()

        if (data.items.length === 0) {
            status.state = "empty"
            data.items = []
        }

        return data.items

    } catch (error) {
        status.state = "error"
        console.log(error)
    }
}

async function renderItems<T extends Book | Room | Trip>(endPoint: END_POINT) {
    const itemList: T[] = await getItems<T>(endPoint) ?? []

    itemList.forEach(item => {

        // li for each item and div for buttons
        const li = document.createElement("li")
        li.className = "li-style"
        const textDiv = document.createElement("div")
        textDiv.className = "text-div-style"
        const btnDiv = document.createElement("div")
        btnDiv.className = "btn-div-style"

        const idSpan = document.createElement("span")
        idSpan.innerText = item.id
        idSpan.className = "id-span-style"

        const titleP = document.createElement("p")
        titleP.innerText = item.title
        titleP.className = "title-p-style"

        const catOrNumDiv = document.createElement("div")
        catOrNumDiv.className = "category-div-style"
        const catOrNumSpan = document.createElement("span")
        catOrNumSpan.className = "cat-or-num-span-style"
        if ("category" in item) {
            catOrNumSpan.innerText = item.category               // book item
        } else if ("price" in item) {
            catOrNumSpan.innerText = item.price.toString()       // trip item
        } else if ("capacity" in item) {
            catOrNumSpan.innerText = item.capacity.toString()    // room item
        }

        // edit and delete button for each li
        const editBtn = document.createElement("button")
        editBtn.innerText = "Edit"
        editBtn.dataset.action = "edit"
        editBtn.className = "btn edit-btn"
        const removeBtn = document.createElement("button")
        removeBtn.innerText = "Remove"
        removeBtn.dataset.action = "remove"
        removeBtn.className = "btn remove-btn"


        btnDiv.append(editBtn, removeBtn)
        catOrNumDiv.append(catOrNumSpan)
        textDiv.append(idSpan, titleP)
        li.append(textDiv, catOrNumDiv, btnDiv)
        ulItem?.append(li)
    })
}

renderItems("books").then()