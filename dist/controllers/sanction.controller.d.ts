import type { Request, Response } from "express";
export declare const getPendingLoans: (req: Request, res: Response) => Promise<void>;
export declare const sanctionLoan: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=sanction.controller.d.ts.map