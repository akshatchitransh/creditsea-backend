import { EmploymentMode } from "../models/BorrowerProfile.js";
interface BREInput {
    dob: Date;
    monthlySalary: number;
    pan: string;
    employmentMode: EmploymentMode;
}
export declare const validateBRE: (data: BREInput) => {
    passed: boolean;
    errors: string[];
};
export {};
//# sourceMappingURL=bre.service.d.ts.map