import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    loading: false,
    error: null,
    authChecked: false,   // naya field
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setUser: (state, action) => {
            state.user = action.payload;
            state.loading = false;
            state.error = null;
        },

        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearUser: (state) => {
            state.user = null;
            state.error = null;
            state.loading = false;
        },
        setAuthChecked: (state, action) => {
            state.authChecked = action.payload;
        },
    },
});

export const { setLoading, setUser, setError, clearUser, setAuthChecked } =
    authSlice.actions;

export default authSlice.reducer;