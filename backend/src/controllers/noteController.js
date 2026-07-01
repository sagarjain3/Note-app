import Note from "../models/Notes.js";

export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
        }

        const note = await Note.create({
            user: req.userId,
            title,
            content,
        });

        return res.status(201).json({
            success: true,
            note,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            notes,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        if (note.user.toString() !== req.userId) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this note",
            });
        }

        await note.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        if (note.user.toString() !== req.userId) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this note",
            });
        }

        note.title = title || note.title;
        note.content = content || note.content;

        await note.save();

        return res.status(200).json({
            success: true,
            note,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};