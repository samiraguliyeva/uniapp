import { createSlice } from "@reduxjs/toolkit";
import { getSingleStudent } from "./StudentsApi";

const initialState = {
    name: "",
    time: "",
    parent_name: "",
    city: "",
    phone: "",
    email: "",
    grade: "",
    isLoading: false,
    error: null,
};
export const studentSingleSlice = createSlice({
    name: "students",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getSingleStudent.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getSingleStudent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.name = action.payload.data.name;
                state.time = action.payload.data.time;
                state.parent_name = action.payload.data.parent_name;
                state.city = action.payload.data.city;
                state.phone = action.payload.data.phone;
                state.email = action.payload.data.email;
                state.grade = action.payload.data.grade;
                // console.log(action.payload);
            })
            .addCase(getSingleStudent.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { } = studentSingleSlice.actions;

export default studentSingleSlice.reducer;
