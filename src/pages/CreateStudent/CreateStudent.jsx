import { useState } from 'react';
import './CreateStudent.css';
import { useDispatch, useSelector } from 'react-redux';
import { createStudentFunc } from '../../features/Students/StudentsApi';


const CreateStudent = () => {

    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        name: "",
        time: "",
        parent_name: "",
        city: "",
        phone: "",
        email: "",
        grade: "",
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })

        // console.log(e.target.value); 
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(formData);
        dispatch(createStudentFunc({ formData }));
    }

    return ( 
        <div>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" name='name' value={formData.name} onChange={handleInputChange} placeholder='name' />
                <br />
                <input type="date" name='time' value={formData.time} onChange={handleInputChange} placeholder='time' />
                <br />
                <input type="text" name='parent_name' value={formData.parent_name} onChange={handleInputChange} placeholder='parent_name' />
                <br />
                <input type="text" name='city' value={formData.city} onChange={handleInputChange} placeholder='city' />
                <br />
                <input type="text" name='phone' value={formData.phone} onChange={handleInputChange} placeholder='phone' />
                <br />
                <input type="email" name='email' value={formData.email} onChange={handleInputChange} placeholder='email' />
                <br />
                <input type="text" name='grade' value={formData.grade} onChange={handleInputChange} placeholder='grade' />
                <br />
                <button type='submit' className='submit-btn'>Add Student</button>
            </form>
        </div>
    );
}



export default CreateStudent; 