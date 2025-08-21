// backend/src/utils/asyncHandler.ts
import { Request, Response, NextFunction, RequestHandler } from "express"; // Import RequestHandler

/**
 * A wrapper for Express async route handlers to automatically catch errors.
 * This prevents the need for manual try-catch blocks in every async route handler.
 *
 * @param fn The asynchronous route handler function.
 * @returns An Express RequestHandler that catches errors and passes them to the next middleware.
 */
const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any> | any): RequestHandler => {
  // Return an Express RequestHandler function
  return (req, res, next) => {
    // Resolve the promise from the async handler function
    // If it resolves, nothing happens (it implicitly completes).
    // If it rejects (an error occurs), it's caught and passed to the next middleware (error handling middleware).
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
