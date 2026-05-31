import mongoose from "mongoose";
export declare enum Role {
    ADMIN = "ADMIN",
    SALES = "SALES",
    SANCTION = "SANCTION",
    DISBURSEMENT = "DISBURSEMENT",
    COLLECTION = "COLLECTION",
    BORROWER = "BORROWER"
}
export interface IUser extends mongoose.Document {
    name: string;
    email: string;
    password: string;
    role: Role;
}
declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default User;
//# sourceMappingURL=User.d.ts.map