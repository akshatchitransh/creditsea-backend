import mongoose from "mongoose";
export var LoanStatus;
(function (LoanStatus) {
    LoanStatus["PENDING"] = "PENDING";
    LoanStatus["SANCTIONED"] = "SANCTIONED";
    LoanStatus["REJECTED"] = "REJECTED";
    LoanStatus["DISBURSED"] = "DISBURSED";
    LoanStatus["CLOSED"] = "CLOSED";
})(LoanStatus || (LoanStatus = {}));
const loanSchema = new mongoose.Schema({
    borrowerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    principalAmount: {
        type: Number,
        required: true,
    },
    tenureDays: {
        type: Number,
        required: true,
    },
    interestRate: {
        type: Number,
        default: 12,
    },
    interestAmount: {
        type: Number,
        required: true,
    },
    totalRepayment: {
        type: Number,
        required: true,
    },
    totalPaid: {
        type: Number,
        default: 0,
    },
    outstandingAmount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: Object.values(LoanStatus),
        default: LoanStatus.PENDING,
    },
    rejectionReason: {
        type: String,
    },
    disbursedAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
const Loan = mongoose.model("Loan", loanSchema);
export default Loan;
//# sourceMappingURL=Loan.js.map