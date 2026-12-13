
import { useState, useEffect } from "react";
import "../App.css";

function Teachers() {

  // Sample Teacher Data
  const sampleTeachers = [
    { id: 1, name: "Ramesh Kumar", email: "ramesh@gmail.com", subject: "Mathematics" },
    { id: 2, name: "Priya Devi", email: "priya.teacher@gmail.com", subject: "Computer Science" },
    { id: 3, name: "Suresh Raj", email: "suresh@gmail.com", subject: "Physics" },
    { id: 4, name: "Lakshmi", email: "lakshmi@gmail.com", subject: "English" },
    { id: 5, name: "Arun Prakash", email: "arun.teacher@gmail.com", subject: "Chemistry" },
    { id: 6, name: "Meena Kumari", email: "meena@gmail.com", subject: "Electronics" },
    { id: 7, name: "Vijay Anand", email: "vijay@gmail.com", subject: "Database Management" },
    { id: 8, name: "Kavitha S", email: "kavitha.teacher@gmail.com", subject: "Web Development" },
    { id: 9, name: "Ganesh Babu", email: "ganesh@gmail.com", subject: "Operating Systems" },
    { id: 10, name: "Divya Rani", email: "divya.teacher@gmail.com", subject: "Computer Networks" }
  ];

  // Teachers State
  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem("teachers");

    if (!saved) {
      return sampleTeachers;
    }

    const existingTeachers = JSON.parse(saved);

    const existingEmails = existingTeachers.map(
      teacher => teacher.email.toLowerCase()
    );

    const newTeachers = sampleTeachers
      .filter(
        teacher => !existingEmails.includes(teacher.email.toLowerCase())
      )
      .map((teacher, index) => ({
        ...teacher,
        id: Date.now() + index
      }));

    return [...existingTeachers, ...newTeachers];
  });

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [editId, setEditId] = useState(null);

  // Save Teachers in LocalStorage
  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  // Clear Form
  const clearForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setEditId(null);
  };

  // Add and Update Teacher
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim()) {
      alert("Please fill all fields");
      return;
    }

    const emailExists = teachers.some(
      teacher =>
        teacher.email.toLowerCase() === email.trim().toLowerCase() &&
        String(teacher.id) !== String(editId)
    );

    if (emailExists) {
      alert("Email already exists!");
      return;
    }

    if (editId !== null) {
      setTeachers(previous =>
        previous.map(teacher =>
          String(teacher.id) === String(editId)
            ? {
                ...teacher,
                name: name.trim(),
                email: email.trim(),
                subject: subject.trim()
              }
            : teacher
        )
      );

      alert("Teacher updated successfully!");
    } else {
      setTeachers(previous => [
        ...previous,
        {
          id: Date.now(),
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim()
        }
      ]);

      alert("Teacher added successfully!");
    }

    clearForm();
  };

  // Edit Teacher
  const handleEdit = (teacher) => {
    setName(teacher.name);
    setEmail(teacher.email);
    setSubject(teacher.subject);
    setEditId(teacher.id);
  };

  // Delete Teacher
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (confirmDelete) {
      setTeachers(previous =>
        previous.filter(teacher => teacher.id !== id)
      );

      if (String(editId) === String(id)) {
        clearForm();
      }
    }
  };

  return (
    <div className="management-section">

      <h2>👩‍🏫 Teacher Management</h2>

      {/* Teacher Form */}
      <form onSubmit={handleSubmit} className="teacher-form">

        <input
          type="text"
          placeholder="Teacher Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <button type="submit">
          {editId !== null ? "Update Teacher" : "Add Teacher"}
        </button>

        {editId !== null && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}

      </form>

      {/* Teacher List */}
      <h3>Teacher List ({teachers.length})</h3>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {teachers.length > 0 ? (
              teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>

                <td>
  <div className="teacher-actions">
    <button
      className="edit-btn"
      onClick={() => handleEdit(teacher)}
    >
      Edit
    </button>

    <button
      className="delete-btn"
      onClick={() => handleDelete(teacher.id)}
    >
      Delete
    </button>
  </div>
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No teachers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Teachers;
