import {handleStatus, renderItems, status} from "./list-renderer.js";

const BASE_URL = "https://books-api.y55.ir"

export function responseTest(response: Response) {
    if (!response.ok) {
        status.state = "error"
        if (response.status >= 400 && response.status < 499) {
            throw new Error(`Error from client ${response.statusText}`)
        } else if (response.status >= 500) {
            throw new Error(`Error from server ${response.statusText}`)
        }
    } else {
        status.state = "success"
    }
}

export async function getItems<T extends All>(endPoint: END_POINT) {

    try {
        status.state = "loading"
        handleStatus(status) // loading status handle
        const response = await fetch(BASE_URL + "/api/" + endPoint)
        responseTest(response)
        const data: { items: T[] } = await response.json()

        if (data.items.length === 0) {
            status.state = "empty"
            handleStatus(status) // empty status handle
            data.items = []
        } else {
            status.state = "success"
            handleStatus(status)
        }


        return data.items

    } catch (error) {
        status.state = "error"
        handleStatus(status)
        console.log(error)
    }
}

export async function postItems(endPoint: END_POINT, title: string, category?: string, price?: number, capacity?: number) {

    try {
        status.state = "loading"
        handleStatus(status)
        const response = await fetch(BASE_URL + "/api/" + endPoint, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: title,
                category: category,
                price: price,
                capacity: capacity
            })
        })
        responseTest(response)
        return true

    } catch (error) {
        status.state = "error"
        handleStatus(status)
        console.log(error)
        return false
    }
}

export async function deleteItems(endPoint: END_POINT, id: string) {

    try {
        status.state = "loading"
        handleStatus(status)
        const response = await fetch(BASE_URL + "/api/" + endPoint + "/" + id, {
            method: "DELETE"
        })
        responseTest(response)
        return true

    } catch (error) {
        status.state = "error"
        handleStatus(status)
        console.log(error)
        return false
    }
}

export async function putItems(endPoint: END_POINT, id: string, title: string, category?: string, price?: number, capacity?: number) {

    try {
        status.state = "loading"
        handleStatus(status)
        const response = await fetch(BASE_URL + "/api/" + endPoint + "/" + id, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: title,
                category: category,
                price: price,
                capacity: capacity
            })
        })
        responseTest(response)
        return true

    } catch (error) {
        status.state = "error"
        handleStatus(status)
        console.log(error)
        return false
    }

}