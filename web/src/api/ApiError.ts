export class ApiError extends Error {   // : Exception
    status: number                        // public int Status
    constructor(status: number, message: string) {
        super(message)                      // : base(message)
        this.status = status
    }
}