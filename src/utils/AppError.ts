export class AppError {
    message: string
    statusCode: number

    constructor(message: string, statudCode: number = 400) {
        this.message = message
        this.statusCode = statudCode
    }
}