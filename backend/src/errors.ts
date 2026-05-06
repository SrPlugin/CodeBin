export class NotFoundError extends Error {
    constructor(public message: string = "Snippet not found or expired") {
        super(message)
    }
}