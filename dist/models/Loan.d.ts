import mongoose from "mongoose";
export declare enum LoanStatus {
    PENDING = "PENDING",
    SANCTIONED = "SANCTIONED",
    REJECTED = "REJECTED",
    DISBURSED = "DISBURSED",
    CLOSED = "CLOSED"
}
export interface ILoan extends mongoose.Document {
    borrowerId: mongoose.Types.ObjectId;
    principalAmount: number;
    tenureDays: number;
    interestRate: number;
    interestAmount: number;
    totalRepayment: number;
    totalPaid: number;
    outstandingAmount: number;
    status: LoanStatus;
    rejectionReason?: string;
    disbursedAt?: Date;
}
declare const Loan: mongoose.Model<ILoan, {}, {}, {}, mongoose.Document<unknown, {}, ILoan, {}, mongoose.DefaultSchemaOptions> & ILoan & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILoan>;
export default Loan;
//# sourceMappingURL=Loan.d.ts.map