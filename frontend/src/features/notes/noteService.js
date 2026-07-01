import api from "../../services/axios.js";

export const createNote = async (noteData) => {
    const response = await api.post("/notes/create-note", noteData);
    return response.data;
};

export const getNotes = async () => {
    const response = await api.get("/notes/getnote");
    return response.data;
};

export const deleteNote = async (id) => {
    const response = await api.delete(`/notes/deletenote/${id}`);
    return response.data;
};

export const updateNote = async (id, noteData) => {
    const response = await api.put(`/notes/updatenote/${id}`, noteData);
    return response.data;
};