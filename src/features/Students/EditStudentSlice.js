import { createSlice } from "@reduxjs/toolkit";
import { editStudentFunc } from "./StudentsApi";

const initialState = {
    isLoading: false,
    error: null,
};

export const editStudentSlice = createSlice({
    name: "editStudent",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(editStudentFunc.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(editStudentFunc.fulfilled, (state, action) => {
                state.isLoading = false;
            })
            .addCase(editStudentFunc.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { } = editStudentSlice.actions;

export default editStudentSlice.reducer;
