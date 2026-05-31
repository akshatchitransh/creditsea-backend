import mongoose from "mongoose";
export declare enum EmploymentMode {
    SALARIED = "SALARIED",
    SELF_EMPLOYED = "SELF_EMPLOYED",
    UNEMPLOYED = "UNEMPLOYED"
}
export interface IBorrowerProfile extends mongoose.Document {
    userId: mongoose.Types.ObjectId;
    fullName: string;
    pan: string;
    dob: Date;
    monthlySalary: number;
    employmentMode: EmploymentMode;
    salarySlipUrl?: string;
    brePassed: boolean;
}
declare const BorrowerProfile: mongoose.Model<IBorrowerProfile, {}, {}, {}, mongoose.Document<unknown, {}, IBorrowerProfile, {}, mongoose.DefaultSchemaOptions> & IBorrowerProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IBorrowerProfile>;
export default BorrowerProfile;
//# sourceMappingURL=BorrowerProfile.d.ts.map