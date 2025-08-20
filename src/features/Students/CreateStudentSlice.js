import { createSlice } from "@reduxjs/toolkit";
import { createStudentFunc } from "./StudentsApi";

const initialState = {
    isLoading: false,
    error: null,
};

export const CreateStudentSlice = createSlice({
    name: "createStudent",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createStudentFunc.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(createStudentFunc.fulfilled, (state, action) => {
                state.isLoading = false;
            })
            .addCase(createStudentFunc.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
});

export const { } = CreateStudentSlice.actions;

export default CreateStudentSlice.reducer;