import './EditStudent.css'
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getSingleStudent } from '../../features/Students/StudentsApi';
import { editStudentFunc } from '../../features/Students/StudentsApi';


const EditStudent = () => {

    const { id } = useParams();

    const dispatch = useDispatch();

    const singleStudent = useSelector((state) => state.student);

    console.log(singleStudent);

    useEffect(() => {
        dispatch(getSingleStudent({ id }));
    }, [dispatch, id]);

    const [formData, setFormData] = useState({
        name: "",
        time: "",
        parent_name: "",
        city: "",
        phone: "",
        email: "",
        grade: "",
    })

    useEffect(() => {
        if (singleStudent) {
            setFormData({
                name: singleStudent.name || "",
                time: singleStudent.time || "",
                parent_name: singleStudent.parent_name || "",
                city: singleStudent.city || "",
                phone: singleStudent.phone || "",
                email: singleStudent.email || "",
                grade: singleStudent.grade || "",
            });
        }
    }, [singleStudent]);

    // Handle form input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            dispatch(editStudentFunc({ id, formData }));
            alert('Student updated successfully!');
        } catch (error) {
            console.error('Failed to update student:', error);
        }
    };
    console.log(formData);
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Name"
                />

                <input
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    placeholder="Time"
                />

                <input
                    type="text"
                    name="parent_name"
                    value={formData.parent_name}
                    onChange={handleInputChange}
                    placeholder="Parent Name"
                />

                <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                />

                <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                />

                <input
                    type="text"
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    placeholder="Grade"
                />
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
}

export default EditStudent;