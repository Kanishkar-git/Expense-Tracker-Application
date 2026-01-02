import express from "express";
import {
  createTransaction,
  deleteTransaction,
  getSummaryByUserId,
  getTransactionsByUserId,
} from "../controllers/transactionsController.js";

const router = express.Router();

router.get("/", clerkAuth, getTransactionsByUserId);
router.get("/summary", clerkAuth, getSummaryByUserId);
router.post("/", clerkAuth, createTransaction);
router.delete("/:id", clerkAuth, deleteTransaction);


export default router;
