
import { useState } from "react";

function Settings({ students = [] }) {

  // General Settings
  const [college, setCollege] = useState(() => {
    return JSON.parse(localStorage.getItem("collegeSettings")) || {
      name: "ABC Engineering College",
      email: "info@abccollege.com",
      phone: "9876543210",
      address: "Chennai, Tamil Nadu"
    };
  });

  // Appearance
  const [theme, setTheme] = useState(
    localStorage.getItem("themeColor") || "#2563eb"
  );

  const [fontSize, setFontSize] = useState(
    localStorage.getItem("fontSize") || "Medium"
  );

  // Notifications
  const [notifications, setNotifications] = useState(() => {
    return JSON.parse(localStorage.getItem("notifications")) || {
      student: true,
      attendance: true,
      fees: false,
      marks: true
    };
  });

  // Password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const saveGeneral = () => {
    localStorage.setItem("collegeSettings", JSON.stringify(college));
    alert("College information saved successfully!");
  };

  const saveAppearance = () => {
    localStorage.setItem("themeColor", theme);
    localStorage.setItem("fontSize", fontSize);

    document.documentElement.style.setProperty(
      "--theme-color", theme
    );

    document.documentElement.style.fontSize =
      fontSize === "Small" ? "14px" :
      fontSize === "Large" ? "18px" : "16px";

    alert("Appearance settings saved!");
  };

  const saveNotifications = () => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    alert("Notification preferences saved!");
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    alert("Demo only: Password change requires backend authentication.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const exportStudents = () => {
    if (students.length === 0) {
      alert("No student records available to export");
      return;
    }

    const headers = [
      "Name", "ID", "Department", "Year", "Email"
    ];

    const rows = students.map(student => [
      student.name,
      student.id,
      student.department,
      student.year,
      student.email
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-data.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Settings</h2>
        <p>Manage your college management system</p>
      </div>

      {/* GENERAL SETTINGS */}
      <section className="settings-section">
        <h3>🏫 General Settings</h3>
        <p className="settings-description">
          Manage your college information
        </p>

        <div className="settings-grid">
          <div className="settings-field">
            <label>College Name</label>
            <input
              value={college.name}
              onChange={e => setCollege({
                ...college, name: e.target.value
              })}
            />
          </div>

          <div className="settings-field">
            <label>College Email</label>
            <input
              type="email"
              value={college.email}
              onChange={e => setCollege({
                ...college, email: e.target.value
              })}
            />
          </div>

          <div className="settings-field">
            <label>Phone Number</label>
            <input
              value={college.phone}
              onChange={e => setCollege({
                ...college, phone: e.target.value
              })}
            />
          </div>

          <div className="settings-field">
            <label>College Address</label>
            <input
              value={college.address}
              onChange={e => setCollege({
                ...college, address: e.target.value
              })}
            />
          </div>
        </div>

        <button className="settings-save" onClick={saveGeneral}>
          Save Changes
        </button>
      </section>

      


      {/* SECURITY */}
      <section className="settings-section">
        <h3>🔐 Security</h3>
        <p className="settings-description">
          Change your administrator password
        </p>

        <form onSubmit={changePassword}>
          <div className="settings-grid">
            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
              />
            </div>

            <div className="settings-field">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </div>

            <div className="settings-field">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
            </div>
          </div>

          <button type="submit" className="settings-save">
            Change Password
          </button>
        </form>
      </section>

      {/* DATA MANAGEMENT */}
      <section className="settings-section">
        <h3>💾 Data Management</h3>
        <p className="settings-description">
          Export and manage your student information
        </p>

        <div className="data-export">
          <div>
            <h4>Student Records</h4>
            <p>{students.length} students registered</p>
          </div>

          <button
            className="settings-save"
            onClick={exportStudents}
          >
            Export CSV
          </button>
        </div>
      </section>

    </div>
  );
}

export default Settings;
