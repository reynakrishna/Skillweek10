import React, { useState } from "react";

function StudentManager() {
  // Initial students list
  const [students, setStudents] = useState([
    { id: 1, name: "Sam", course: "AI" },
    { id: 2, name: "Riya", course: "DS" },
    { id: 3, name: "Arjun", course: "ML" },
    { id: 4, name: "Neha", course: "Cloud" },
    { id: 5, name: "Kiran", course: "Web Dev" }
  ]);

  // New student input state
  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    course: ""
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({
      ...newStudent,
      [name]: value
    });
  };

  // Add student
  const addStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, newStudent]);

    // Clear input fields
    setNewStudent({ id: "", name: "", course: "" });
  };

  // Delete student
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Manager</h2>

      {/* Input Fields */}
      <input
        type="number"
        name="id"
        placeholder="Enter ID"
        value={newStudent.id}
        onChange={handleChange}
        style={{ margin: "5px" }}
      />

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={newStudent.name}
        onChange={handleChange}
        style={{ margin: "5px" }}
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={newStudent.course}
        onChange={handleChange}
        style={{ margin: "5px" }}
      />

      <button onClick={addStudent} style={{ margin: "5px" }}>
        Add Student
      </button>

      {/* Display Students */}
      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => deleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;