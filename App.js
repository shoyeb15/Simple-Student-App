import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: ""
  });

  // Load data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));
    if (data) setStudents(data);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addStudent = (e) => {
    e.preventDefault();
    const newStudent = { id: Date.now(), ...formData };
    setStudents([...students, newStudent]);
    setFormData({ name: "", age: "", course: "" });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="main">
      <div className="box">

        <h2>🎓 Student Manager</h2>

        {/* Form */}
        <form onSubmit={addStudent}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={formData.course}
            onChange={handleChange}
            required
          />
          <button>Add Student</button>
        </form>

        {/* Student List */}
        <div className="list">
          {students.length === 0 ? (
            <p>No Students Yet</p>
          ) : (
            students.map((s) => (
              <div className="item" key={s.id}>
                <div>
                  <b>{s.name}</b><br />
                  <small>{s.age} yrs | {s.course}</small>
                </div>
                <button onClick={() => deleteStudent(s.id)}>❌</button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;