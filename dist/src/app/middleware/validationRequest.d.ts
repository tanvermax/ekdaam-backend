import type { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
export declare const validateRequest: (ZodSchema: ZodObject<any>) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=validationRequest.d.ts.map