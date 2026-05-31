import type { Request, Response, NextFunction } from "express";
import { Role } from "../models/User.js";
export declare const authorizeRoles: (...roles: Role[]) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=role.middleware.d.ts.map