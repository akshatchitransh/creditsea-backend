import { Role } from "../models/User.js";
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        const user = req.user;
        // Check if user exists
        if (!user) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        // Check role access
        if (!roles.includes(user.role)) {
            return res.status(403).json({
                message: "Forbidden",
            });
        }
        next();
    };
};
//# sourceMappingURL=role.middleware.js.map