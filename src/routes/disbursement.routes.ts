import express from "express";

import {
  getSanctionedLoans,
  disburseLoan,
} from "../controllers/disbursement.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";

import { Role } from "../models/User.js";

const router = express.Router();

/**
 * GET SANCTIONED LOANS
 * Accessible by:
 * - DISBURSEMENT
 * - ADMIN
 */
router.get(
  "/sanctioned",

  authMiddleware,

  authorizeRoles(
    Role.DISBURSEMENT,
    Role.ADMIN
  ),

  getSanctionedLoans
);

/**
 * DISBURSE LOAN
 * Accessible by:
 * - DISBURSEMENT
 * - ADMIN
 */
router.patch(
  "/:loanId",

  authMiddleware,

  authorizeRoles(
    Role.DISBURSEMENT,
    Role.ADMIN
  ),

  disburseLoan
);

export default router;