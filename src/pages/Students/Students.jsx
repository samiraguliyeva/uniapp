import './Students.css';
import { useDispatch, useSelector } from 'react-redux';
import { getStudents, removeStudents } from '../../features/Students/StudentsApi';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Students = () => {
     const dispatch = useDispatch();
     const allStudents = useSelector((state) => state.students.students.data);
     const isLoading = useSelector((state) => state.students.isLoading);

     console.log(allStudents);

     useEffect(() => {
          dispatch(getStudents());
     }, [dispatch]);

     return (
          <div>
               <h2>Students</h2>
               <div className='text-end'>
                    <Link to={'/createstudents'} className='create-student-btn'>
                         + Add Student
                    </Link>
               </div>
               {
                    isLoading ? 'Loading...' :
                         allStudents?.length > 0 ? (
                              <ul>
                                   {allStudents.map((student) => (
                                        <li key={student.id}>
                                             <Link to={`/students/${student.id}`}>
                                                  {student.name} - {student.email} - {student.phone}
                                             </Link>
                                             <br />
                                             <Link to={`/edit/${student.id}`} className='edit-student'>
                                                  Edit Student Details
                                             </Link>
                                             <button type='button' onClick={() => dispatch(removeStudents(student.id))}>Remove</button>
                                        </li>
                                   ))}
                              </ul>
                         ) : (
                              <p>No students found.</p>
                         )
               }
          </div>
     );
}

export default Students;
