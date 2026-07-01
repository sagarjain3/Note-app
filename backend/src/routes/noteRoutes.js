import express from "express";
import isAuth from "../middleware/isAuth.js";
import { createNote, deleteNote, getNotes, updateNote } from "../controllers/noteController.js";

const noteRouter = express.Router();

noteRouter.post("/create-note", isAuth, createNote);
noteRouter.get("/getnote", isAuth, getNotes);
noteRouter.delete("/deletenote/:id", isAuth, deleteNote);
noteRouter.put("/updatenote/:id", isAuth, updateNote);

export default noteRouter;