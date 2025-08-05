import { Request, Response, NextFunction } from "express";

export interface ApiError extends Error {
    statusCode?: number;
}

const errorHandler = (err: ApiError, req: Request, res: Response, next: NextFunction) => {
    let error = {...err}
    error.message = err.message

    // Log error
    console.error(err)

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        const message = 'Resource not found';
        error = {...error, statusCode: 404, message}
    }
    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values((err as any).errors).map((val: any) => val.message).join(', ');
        error = {...error, statusCode: 400, message}
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Server Error'
    })
}

export default errorHandler
