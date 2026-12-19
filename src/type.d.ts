type STATUS = { state: "idle" | "loading" | "success" | "error" | "empty" }

interface All {
    id: string
    title: string
}

interface Book extends All {
    category: string
}

interface Trip extends All {
    price: number
}

interface Room extends All {
    capacity: number
}

type END_POINT = "books" | "trips" | "rooms"