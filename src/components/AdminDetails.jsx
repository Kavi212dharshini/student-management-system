
function AdminDetails() {
  return (
    <div className="admin-details-page">

      <div className="admin-page-header">
        <div>
          <h2>Admin Details</h2>
          <p>Manage and view administrator information</p>
        </div>
        <span className="admin-status">● Active</span>
      </div>

      <div className="admin-profile-card">

        <div className="admin-profile-top">
          <div className="admin-avatar">👤</div>
          <div>
            <h2>Administrator</h2>
            <p>Super Admin</p>
            <span className="admin-badge">Admin Account</span>
          </div>
        </div>

        <div className="admin-info-grid">

          <div className="admin-info-box">
            <span>Full Name</span>
            <h4>Administrator</h4>
          </div>

          <div className="admin-info-box">
            <span>Email Address</span>
            <h4>admin@gmail.com</h4>
          </div>

          <div className="admin-info-box">
            <span>Role</span>
            <h4>Super Admin</h4>
          </div>

          <div className="admin-info-box">
            <span>Department</span>
            <h4>Administration</h4>
          </div>

          <div className="admin-info-box">
            <span>Account Status</span>
            <h4 className="active-text">Active</h4>
          </div>

          <div className="admin-info-box">
            <span>Access Level</span>
            <h4>Full Access</h4>
          </div>

        </div>
      </div>

      <div className="admin-note">
        <h3>🔐 Administrator Access</h3>
        <p>
          The administrator can manage students, teachers,
          courses, attendance, marks and system settings.
        </p>
      </div>

    </div>
  );
}

export default AdminDetails;
