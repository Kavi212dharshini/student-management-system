
import { useState, useEffect } from "react";
import "../App.css";

function AddStudent({ students, setStudents }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [attendance, setAttendance] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [feesPaid, setFeesPaid] = useState("Not Paid");

  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Dashboard Statistics
  const totalStudents = students.length;

  const totalDepartments = new Set(
    students.map((student) => student.department)
  ).size;

  const averageAttendance =
    totalStudents > 0
      ? (
          students.reduce(
            (total, student) => total + Number(student.attendance || 0),
            0
          ) / totalStudents
        ).toFixed(1)
      : 0;

  const averageCGPA =
    totalStudents > 0
      ? (
          students.reduce(
            (total, student) => total + Number(student.cgpa || 0),
            0
          ) / totalStudents
        ).toFixed(2)
      : 0;

  const feesPaidCount = students.filter(
    (student) => student.feesPaid === "Paid"
  ).length;

  // Save students in LocalStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Clear form
  const clearForm = () => {
    setName("");
    setEmail("");
    setDepartment("");
    setYear("");
    setAttendance("");
    setCgpa("");
    setFeesPaid("Not Paid");
    setEditId(null);
  };

  // Add and Update Student
  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = students.some(
      (student) =>
        student.email.toLowerCase() === email.trim().toLowerCase() &&
        student.id !== editId
    );

    if (emailExists) {
      alert("Email already exists!");
      return;
    }

    const studentData = {
      id: editId || Date.now(),
      name: name.trim(),
      email: email.trim(),
      department,
      year,
      attendance: Number(attendance),
      cgpa: Number(cgpa),
      feesPaid
    };

    
if (editId) {
  setStudents((previous) =>
    previous.map((student) =>
      student.id === editId ? studentData : student
    )
  );

  addNotification(`Student ${name} details updated successfully`);
  alert("Student updated successfully!");

} else {
  setStudents((previous) => [...previous, studentData]);

  addNotification(`New student ${name} registered successfully`);
  alert("Student added successfully!");
}

clearForm();

  };

  // Edit Student
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setYear(student.year);
    setAttendance(String(student.attendance));
    setCgpa(String(student.cgpa));
    setFeesPaid(student.feesPaid);
  };

  // Delete Student
  
const handleDelete = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (confirmDelete) {
    const deletedStudent = students.find(
      (student) => student.id === id
    );

    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );

    addNotification(
      `Student ${deletedStudent.name} deleted successfully`
    );

    if (editId === id) {
      clearForm();
    }
  }
};


  // Search Students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.department}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
return(
  <div className="student-container">
  <div className="student-page-header">
    <h2>🎓 Student Management</h2>
    <span>Total Students: {students.length}</span>
  </div>

  <div className="student-form-section">
    <h3>{editId ? "✏️ Edit Student" : "➕ Add New Student"}</h3>
      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        >
          <option value="">Select Department</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="IT">IT</option>
          <option value="CCE">CCE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        <input
          type="number"
          placeholder="Attendance Percentage"
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
          min="0"
          max="100"
          required
        />

        <input
          type="number"
          placeholder="CGPA (0 - 10)"
          value={cgpa}
          onChange={(e) => setCgpa(e.target.value)}
          min="0"
          max="10"
          step="0.01"
          required
        />

        <select
          value={feesPaid}
          onChange={(e) => setFeesPaid(e.target.value)}
          required
        >
          <option value="Paid">Fees Paid</option>
          <option value="Not Paid">Fees Not Paid</option>
          <option value="Pending">Fees Pending</option>
        </select>

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>
</div>
      <div className="student-list-header">
        <h2>Student List</h2>

        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <p>Total Students: {students.length}</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Year</th>
              <th>Attendance</th>
              <th>CGPA</th>
              <th>Fees Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>{student.attendance}%</td>
                  <td>{student.cgpa}</td>
                  <td>{student.feesPaid}</td>

                 
                <td>
  <div className="student-actions">
    <button
      type="button"
      className="student-edit-btn"
      onClick={() => handleEdit(student)}
    >
      Edit
    </button>

    <button
      type="button"
      className="student-delete-btn"
      onClick={() => handleDelete(student.id)}
    >
      Delete
    </button>
  </div>
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
); 
}

export default AddStudent;
