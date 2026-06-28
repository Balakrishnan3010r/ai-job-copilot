import { ZodError, ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
    (schema: ZodSchema) =>
        (
            req: Request,
            res: Response,
            next: NextFunction
        ) => {
            try {
                schema.parse(req.body);

                next();
            } catch (error) {
                if (error instanceof ZodError) {
                    return res.status(400).json({
                        success: false,
                        errors: error.issues.map(
                            (issue) => ({
                                field: issue.path[0],
                                message: issue.message,
                            })
                        ),
                    });
                }

                return res.status(500).json({
                    success: false,
                    message: "Validation error",
                });
            }
        };