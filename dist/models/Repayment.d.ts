import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    loan: mongoose.Types.ObjectId;
    amount: number;
    paymentMode: "UPI" | "BANK_TRANSFER" | "CASH";
    utrNumber: string;
    paymentDate: NativeDate;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=Repayment.d.ts.map