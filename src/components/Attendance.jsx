
import { useState } from "react";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function Attendance({ students =[], records ={}, setRecords }) {
  const [date, setDate] = useState(getToday());

  const todayRecords =( records|| {})[date] || {};

  const presentCount = students.filter(
    student => todayRecords[student.id] === "Present"
  ).length;

  const absentCount = students.filter(
    student => todayRecords[student.id] === "Absent"
  ).length;

  const notMarked = students.length - presentCount - absentCount;

  function markAttendance(studentId, status) {
    setRecords(prev => ({
      ...prev,
      [date]: {
        ...(prev[date] || {}),
        [studentId]: status
      }
    }));
  }

  function getPercentage(studentId) {
    let present = 0;
    let total = 0;

    Object.values(records || {}).forEach(day => {
      if (day[studentId] === "Present") {
        present++;
        total++;
      } else if (day[studentId] === "Absent") {
        total++;
      }
    });

    return total > 0
      ? ((present / total) * 100).toFixed(1)
      : "0.0";
  }

  const overallPercentage = students.length > 0
    ? (
        students.reduce(
          (sum, student) =>
            sum + Number(getPercentage(student.id)),
          0
        ) / students.length
      ).toFixed(1)
    : "0.0";

  return (
    <div className="attendance-page">

      <div className="attendance-header">
        <div>
          <h2>📅 Attendance Management</h2>
          <p>Manage daily student attendance and performance.</p>
        </div>

        <div>
          <label>Select Date: </label>
          <input
            type="date"
            value={date}
            max={getToday()}
            onChange={e => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="attendance-stats">

        <div className="attendance-stat">
          <h3>{students.length}</h3>
          <p>Total Students</p>
        </div>

        <div className="attendance-stat present">
          <h3>{presentCount}</h3>
          <p>Present</p>
        </div>

        <div className="attendance-stat absent">
          <h3>{absentCount}</h3>
          <p>Absent</p>
        </div>

        <div className="attendance-stat">
          <h3>{notMarked}</h3>
          <p>Not Marked</p>
        </div>

        <div className="attendance-stat percentage">
          <h3>{overallPercentage}%</h3>
          <p>Overall Attendance</p>
        </div>

      </div>

      <div className="attendance-table-section">

        <h3>Student Attendance</h3>

        {students.length === 0 ? (
          <p>No students registered. Please add students first.</p>
        ) : (
          <div className="attendance-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Today's Status</th>
                  <th>Attendance %</th>
                </tr>
              </thead>

              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>

                    <td>
                      <select
                        className="attendance-select"
                        value={todayRecords[student.id] || ""}
                        onChange={e =>
                          markAttendance(student.id, e.target.value)
                        }
                      >
                        <option value="">Not Marked</option>
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                      </select>
                    </td>

                    <td>
                      <strong>
                        {getPercentage(student.id)}%
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default Attendance;
