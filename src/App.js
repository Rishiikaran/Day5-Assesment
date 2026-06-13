import { useState } from 'react';
import './App.css';
import React from 'react';  

function App() {
  
  const [formData, setFormData] = useState({
    courseName: "",
    courseCode: "",
    semester: "semester 1"
  });

  
  const [courses, setCourses] = useState([]);

  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  
  const handleAddCourse = (e) => {
    e.preventDefault(); 

    
    if (!formData.courseName || !formData.courseCode || !formData.semester) {
      alert("Please fill in all fields!");
      return;
    }

    
    const newCourse = {
      id: Date.now(), 
      courseName: formData.courseName,
      courseCode: formData.courseCode,
      semester: formData.semester
    };

    setCourses([...courses, newCourse]);

    
    setFormData({
      courseName: "",
      courseCode: "",
      semester: "semester 1"
    });
  };

  
  const handleDeleteCourse = (id) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  return (
    <div class = "Form" >
      <h1><center>Course Registration System</center></h1>

      
      <div >
        <h3>Register Form</h3>
        <form onSubmit={handleAddCourse}>
          <div>
            <label htmlFor="courseName">Course Name:</label>
            <input
              type="text"
              id="courseName"
              name="courseName"
              value={formData.courseName}
              onChange={handleInputChange}
              placeholder="Enter course name"
            />
          </div> <br/>

          <div >
            <label htmlFor="courseCode">Course Code:</label>
            <input
              type="text"
              id="courseCode"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleInputChange}
              placeholder="Enter course code"
            />
          </div> <br/>

          <div >
            <label htmlFor="semester">Semester:</label>
            <select
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
            >
              <option>Semester 1</option>
              <option>Semester 2</option>
              <option>Semester 3</option>
              <option>Semester 4</option>
            </select>
          </div> <br/>

          <button type="submit">Add Course</button>
        </form>
      </div>
      <br/>

      
      {courses.length > 0 && (
        <div >
          <h2>Registered Courses</h2>
          <table border="1">
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Semester</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>{course.courseCode}</td>
                  <td>{course.courseName}</td>
                  <td>{course.semester}</td>
                  <td>
                    
                    <button
                      
                      onClick={() => handleDeleteCourse(course.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    
  );
}

export default App;
