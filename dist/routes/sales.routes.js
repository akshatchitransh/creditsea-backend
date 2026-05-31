import express from "express";
import { getSalesLeads, } from "../controllers/sales.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { Role } from "../models/User.js";
const router = express.Router();
/**
 * GET SALES LEADS
 * Accessible by:
 * - SALES
 * - ADMIN
 */
router.get("/leads", authMiddleware, authorizeRoles(Role.SALES, Role.ADMIN), getSalesLeads);
export default router;
//# sourceMappingURL=sales.routes.js.map