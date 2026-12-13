
import React, { useState, useEffect } from "react";
import "./App.css";
import Teachers from "./components/Teachers";
import AddStudent from "./components/EditStudent";
import Courses from "./components/Courses";
import Attendance from "./components/Attendance";
import Marks from "./components/Marks";
import Settings from "./components/Settings";
import AdminDetails from "./components/AdminDetails";
function App() {
  const [students, setStudents] = useState(() => {
     const saved = localStorage.getItem("students");
  return saved ? JSON.parse(saved) : [];
}); 
   const [showAdmin, setShowAdmin] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
  const saved = localStorage.getItem("attendanceRecords");

  try {
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
});

  const [teachers, setTeachers] = useState(() => {
    return JSON.parse(localStorage.getItem("teachers")) || [];
  });

  const [activePage, setActivePage] = useState("Dashboard");

const [notifications, setNotifications] = useState(() => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("notifications")
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
});

const [showNotifications, setShowNotifications] = useState(false);

// Save notifications
useEffect(() => {
  localStorage.setItem("notifications", JSON.stringify(notifications));
}, [notifications]);

// Add a new notification
const addNotification = (message) => {
  const newNotification = {
    id: Date.now(),
    message,
    time: new Date().toLocaleString(),
    read: false
  };

  setNotifications((previous) => [
    newNotification,
    ...previous
  ]);
};

// Bell click
const handleNotificationClick = () => {
  setShowNotifications(!showNotifications);

  setNotifications((previous) =>
    previous.map((item) => ({ ...item, read: true }))
  );
};

const unreadCount = Array.isArray(notifications)
  ? notifications.filter((item) => !item.read).length
  : 0;

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);useEffect(() => {
  localStorage.setItem(
    "attendanceRecords",
    JSON.stringify(attendanceRecords)
  );
}, [attendanceRecords]);


  const totalStudents = students.length;

  const totalDepartments = new Set(
    students.map((student) => student.department)
  ).size;

  
const getStudentAttendancePercentage = (studentId) => {
  let present = 0;
  let total = 0;

  Object.values(attendanceRecords || {}).forEach((day) => {
    if (day[studentId] === "Present") {
      present++;
      total++;
    } else if (day[studentId] === "Absent") {
      total++;
    }
  });

  return total > 0 ? (present / total) * 100 : 0;
};

const averageAttendance =
  totalStudents > 0
    ? (
        students.reduce(
          (sum, student) =>
            sum + getStudentAttendancePercentage(student.id),
          0
        ) / totalStudents
      ).toFixed(1)
    : "0.0";


  const averageCGPA =
    totalStudents > 0
      ? (
          students.reduce(
            (sum, student) =>
              sum + Number(student.cgpa || 0),
            0
          ) / totalStudents
        ).toFixed(2)
      : 0;

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Students", icon: "👨‍🎓" },
    { name: "Teachers", icon: "👩‍🏫" },
    { name: "Courses", icon: "📚" },
    { name: "Attendance", icon: "📅" },
    { name: "Marks", icon: "📝" },
    { name: "Settings", icon: "⚙" }
  ];

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <>
            <header className="topbar">
              <div>
                <h2>Dashboard</h2>
                <p>Welcome back, Admin!</p>
              </div>
<div className="top-header">
  <div className="header-right">

   



      

<div className="admin-container">

  <button
    className="admin-btn"
    onClick={() => setShowAdmin(!showAdmin)}
  >
    👤 Admin ⌄
  </button>
{showAdmin && (
  <div className="admin-dropdown">

    <button onClick={() => {
      setShowAdmin(false);
      setActivePage("Admin Details");
    }}>
      👤 Admin Details
    </button>

    <button onClick={() => {
      setShowAdmin(false);
      alert("Logged out successfully!");
    }}>
      
      🚪 Logout
    </button>

  </div>
)}
</div>
   

  </div>
</div>

</header>     
  
<section className="stats">
  <div className="stat-card" onClick={() => setActivePage("Students")}>
    <span>👨‍🎓</span>
    <p>Total Students</p>
    <h2>{totalStudents}</h2>
    <small>Registered students</small>
  </div>

  <div className="stat-card" onClick={() => setActivePage("Teachers")}>
    <span>👩‍🏫</span>
    <p>Total Teachers</p>
    <h2>{teachers.length}</h2>
    <small>Teaching staff</small>
  </div>

  <div className="stat-card" onClick={() => setActivePage("Courses")}>
    <span>🏢</span>
    <p>Total Departments</p>
    <h2>6</h2>
    <small>Available departments</small>
  </div>

  <div className="stat-card" onClick={() => setActivePage("Marks")}>
    <span>🎓</span>
    <p>Average CGPA</p>
    <h2>{averageCGPA}</h2>
    <small>Student academic performance</small>
  </div>

  <div className="stat-card" onClick={() => setActivePage("Courses")}>
    <span>📚</span>
    <p>Total Courses</p>
    <h2>6</h2>
    <small>Available courses</small>
  </div>

  <div className="stat-card" onClick={() => setActivePage("Attendance")}>
    <span>📊</span>
    <p>Attendance</p>
    <h2>{averageAttendance}%</h2>
    <small>Overall attendance</small>
  </div>
</section>

             

              
          </>
        );

      case "Students":
        return (
        
            <AddStudent
  students={students}
  setStudents={setStudents}
  
/>
          
        );

      case "Teachers":
        return <Teachers />;

      case "Courses":
        return (
          <section className="management-section">
            <Courses />
          </section>
        );

      case "Attendance":
        return( <Attendance students={students} 
        records ={attendanceRecords} setRecords={setAttendanceRecords}/>);

      case "Marks":
        return <Marks students={students} />;

      case "Settings":
        return <Settings students={students} />;
      case "Admin Details":
        return <AdminDetails />
      default:
        return <h2>Page not found</h2>;
    }
  };

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🎓 College Management</h2>

        {/* Admin Profile button */}
        

        {/* Sidebar Navigation */}
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        
      </aside>

     <main className="main">

  {activePage !== "Dashboard" && (
    <button
      className="back-dashboard-btn"
      onClick={() => setActivePage("Dashboard")}
    >
      ← Back to Dashboard
    </button>
  )}

  {renderContent()}

        <footer>
          © 2026 EduManage | Student Management System
        </footer>
      </main>

    </div>
  );
}

export default App;
