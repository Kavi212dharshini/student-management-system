
import { useState, useEffect } from "react";
import "../App.css";

function Marks({ students }) {
  const [marks, setMarks] = useState(() => {
    return JSON.parse(localStorage.getItem("studentMarks")) || {};
  });

  useEffect(() => {
    localStorage.setItem("studentMarks", JSON.stringify(marks));
  }, [marks]);

  const handleMarkChange = (studentId, subject, value) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [subject]: value
      }
    }));
  };

  const subjects = ["Tamil", "English", "Maths", "Computer Science"];

  const getTotal = (studentId) => {
    const studentMarks = marks[studentId] || {};
    return subjects.reduce(
      (total, subject) => total + Number(studentMarks[subject] || 0),
      0
    );
  };

  const getGrade = (total) => {
    const average = total / subjects.length;

    if (average >= 90) return "A+";
    if (average >= 80) return "A";
    if (average >= 70) return "B";
    if (average >= 60) return "C";
    if (average >= 50) return "D";
    return "F";
  };

  return (
    <div className="management-section">
      <h2>📝 Marks Management</h2>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              {subjects.map((subject) => (
                <th key={subject}>{subject}</th>
              ))}
              <th>Total</th>
              <th>Average</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => {
              const total = getTotal(student.id);

              return (
                <tr key={student.id}>
                  <td>{student.name}</td>

                  {subjects.map((subject) => (
                    <td key={subject}>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0"
                        value={marks[student.id]?.[subject] ?? ""}
                        onChange={(e) =>
                          handleMarkChange(
                            student.id,
                            subject,
                            e.target.value
                          )
                        }
                        style={{ width: "65px" }}
                      />
                    </td>
                  ))}

                  <td>{total} / 400</td>
                  <td>{(total / 4).toFixed(1)}%</td>
                  <td>{getGrade(total)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Marks;
