const BASE_URL = "https://books-api.y55.ir";
const status = { state: "idle" };
export function responseTest(response) {
    if (!response.ok) {
        status.state = "error";
        if (response.status >= 400 && response.status < 499) {
            throw new Error(`Error from server ${response.statusText}`);
        }
        else if (response.status >= 500) {
            throw new Error(`Error from client ${response.statusText}`);
        }
    }
}
export async function getItems(endPoint) {
    try {
        status.state = "loading";
        const response = await fetch(BASE_URL + "/api/" + endPoint);
        responseTest(response);
        const data = await response.json();
        if (data.items.length === 0) {
            status.state = "empty";
            data.items = [];
        }
        return data.items;
    }
    catch (error) {
        status.state = "error";
        console.log(error);
    }
}
//# sourceMappingURL=api-services.js.map