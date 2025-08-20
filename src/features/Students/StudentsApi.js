import { createAsyncThunk } from "@reduxjs/toolkit";
import API from '../../libs/Api';

export const getStudents = createAsyncThunk(
    'students/getStudents',
    async () => {
        try {
            const response = await API.get('students');
            // console.log('START RESPONSE');
            // console.log(response.data);
            // console.log('END RESPONSE')
            return response.data;
        } catch (error) {
            console.log(error);
        }
    }
);


export const removeStudents = createAsyncThunk(
    'student_remove/removeStudents',
    async ({ studentId }) => {
        try {
            const response = await API.delete(`students/${studentId}`);
            return studentId;
        } catch (error) {
            console.log(error);
        }
    }
);

//get single student

export const getSingleStudent = createAsyncThunk(
    'student/getSingleStudent',
    async ({ id }) => {
        try {
            const response = await API.get(`students/${id}`);
            // console.log('API Response:', response.data);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch student data');
        }
    }
);

//create student function

export const createStudentFunc = createAsyncThunk(
    "createStudent/createStudentFunc",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await API.post('students', formData);
            console.log('API Response: ', response.data);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create student');
        }
    }
);


//update
export const editStudentFunc = createAsyncThunk(
    "editStudent/editStudentFunc",
    async (id, formData, { rejectWithValue }) => {
        try {
            const response = await API.put(`students/${id}`, formData);
            console.log('API Response:', response.data);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create student'
            );
        }
    }
);







