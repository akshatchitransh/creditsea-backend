import User, { Role, } from "../models/User.js";
import Loan from "../models/Loan.js";
export const getSalesLeads = async (req, res) => {
    try {
        // Get all borrowers
        const borrowers = await User.find({
            role: Role.BORROWER,
        });
        // Get borrower IDs who already applied
        const appliedLoanBorrowers = await Loan.distinct("borrowerId");
        // Filter borrowers who haven't applied
        const leads = borrowers.filter((borrower) => !appliedLoanBorrowers.some((id) => id.toString() ===
            borrower._id.toString()));
        res.status(200).json({
            leads,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
            error,
        });
    }
};
//# sourceMappingURL=sales.controller.js.map