import { createSlice } from "@reduxjs/toolkit";

const noteSlice = createSlice({
    name: "notes",
    initialState: {
        notes: [],
        loading: false,
        error: null,
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setNotes: (state, action) => {
            state.notes = action.payload;
            state.loading = false;
            state.error = null;
        },

        addNote: (state, action) => {
            state.notes.unshift(action.payload);
            state.loading = false;
            state.error = null;
        },

        removeNote: (state, action) => {
            state.notes = state.notes.filter(
                (note) => note._id !== action.payload
            );
            state.loading = false;
            state.error = null;
        },

        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearNotes: (state) => {
            state.notes = [];
            state.loading = false;
            state.error = null;
        },
        editNote: (state, action) => {
            state.notes = state.notes.map((note) =>
                note._id === action.payload._id ? action.payload : note
            );
            state.loading = false;
            state.error = null;
        },
    },
});

export const { setLoading, setNotes, addNote, removeNote, setError, clearNotes, editNote } =
    noteSlice.actions;

export default noteSlice.reducer;