import mongoose from "mongoose";
export var EmploymentMode;
(function (EmploymentMode) {
    EmploymentMode["SALARIED"] = "SALARIED";
    EmploymentMode["SELF_EMPLOYED"] = "SELF_EMPLOYED";
    EmploymentMode["UNEMPLOYED"] = "UNEMPLOYED";
})(EmploymentMode || (EmploymentMode = {}));
const borrowerProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    fullName: {
        type: String,
        required: true,
    },
    pan: {
        type: String,
        required: true,
    },
    dob: {
        type: Date,
        required: true,
    },
    monthlySalary: {
        type: Number,
        required: true,
    },
    employmentMode: {
        type: String,
        enum: Object.values(EmploymentMode),
        required: true,
    },
    salarySlipUrl: {
        type: String,
    },
    brePassed: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
const BorrowerProfile = mongoose.model("BorrowerProfile", borrowerProfileSchema);
export default BorrowerProfile;
//# sourceMappingURL=BorrowerProfile.js.map