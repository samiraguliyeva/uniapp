import { createSlice } from "@reduxjs/toolkit";
import { removeStudents } from "./StudentsApi";

const initialState = {
    isLoading: false,
    error: null,
};

export const studentsRemoveSlice = createSlice({
    name: "student_remove",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(removeStudents.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(removeStudents.fulfilled, (state, action) => {
                state.isLoading = false;
                window.location.reload();
            })
            .addCase(removeStudents.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { } = studentsRemoveSlice.actions;

export default studentsRemoveSlice.reducer;