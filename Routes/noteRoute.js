import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "../Controller/noteController.js";

const router = express.Router();

router.get("/", authMiddleware, getNotes);

router.post("/", authMiddleware, createNote);

router.delete("/:id", authMiddleware, deleteNote);

router.put("/:id", authMiddleware, updateNote);

export default router;