import mongoose from "mongoose";
export var Role;
(function (Role) {
    Role["ADMIN"] = "ADMIN";
    Role["SALES"] = "SALES";
    Role["SANCTION"] = "SANCTION";
    Role["DISBURSEMENT"] = "DISBURSEMENT";
    Role["COLLECTION"] = "COLLECTION";
    Role["BORROWER"] = "BORROWER";
})(Role || (Role = {}));
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: Object.values(Role),
        default: Role.BORROWER,
    },
}, {
    timestamps: true,
});
const User = mongoose.model("User", userSchema);
export default User;
//# sourceMappingURL=User.js.map