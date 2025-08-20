import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from './features/Students/StudentsSlice';
import student_removeReducer from './features/Students/RemoveSlice';
import studentReducer from './features/Students/StudentSingleSlice';
import createStudentReducer from './features/Students/CreateStudentSlice';
import editStudentReducer from './features/Students/EditStudentSlice';

export const store = configureStore({
    reducer: {
        students: studentsReducer, 
        student_remove: student_removeReducer,
        student: studentReducer,
        createStudent: createStudentReducer,
        editStudent: editStudentReducer
    }
});

export const useAppDispatch = () => useDispatch();


