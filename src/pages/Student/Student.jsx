import { useParams } from 'react-router-dom';
import './Student.css';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSingleStudent } from '../../features/Students/StudentsApi';

const Student = () => {

    const { id } = useParams();

    const dispatch = useDispatch(); //useDispatch-metodlari elave etmek ucundur

    const singleStudent = useSelector((state) => state.student);
    const isLoading = useSelector((state) => state.student.isLoading);
    const error = useSelector((state) => state.student.error);

    console.log(singleStudent)

    console.log('ID =' + id);


    useEffect(() => {
        dispatch(getSingleStudent({ id }));
    }, [dispatch, id]);

    return (
        <div>
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {!isLoading && !error && (
                <div>
                    <p>Name: {singleStudent.name}</p>
                    <p>Phone: {singleStudent.phone}</p>
                    <p>Email: {singleStudent.email}</p>
                    <p>Time: {singleStudent.time}</p>
                    <p>Parent Name: {singleStudent.parent_name}</p>
                    <p>City: {singleStudent.city}</p>
                    <p>Grade: {singleStudent.grade}</p>
                </div>
            )}
        </div>
    );
}

export default Student; 