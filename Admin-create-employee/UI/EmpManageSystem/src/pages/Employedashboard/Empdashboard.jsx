import React, { useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaIdBadge,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";
import "../../css/style.css";
import { useDispatch, useSelector } from "react-redux";
import { getEmployeeProfile } from "../../redux/slice/empmanageSlice";
import { Link, useNavigate } from "react-router-dom";
const EmployeeDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading } = useSelector((state) => state.emp);
  console.log("employe details", user);
  useEffect(() => {
    if (user?.isFirstLogin) {
      alert("This is your first login! Please change your password.");
      navigate("/changepassword");
    }
  }, [user, navigate]);
  useEffect(() => {
    dispatch(getEmployeeProfile());
  }, [dispatch]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  if (isLoading) return <h3>Loading...</h3>;

  return (
    <div className="emp-dashboard d-flex bg-light min-vh-100">
      {/* LEFT SIDEBAR */}
      <div className="sidebar d-flex flex-column p-4 shadow-lg bg-white">
        <div className="profile-avatar mb-3 text-center">
          <FaUser size={60} className="text-primary" />
        </div>
        <h5 className="text-center fw-bold">{user.name}</h5>
        <p className="text-center text-white mb-3">{user.email}</p>
        <p className="text-center text-white mb-3">{user.role}</p>
        <span
          className={`status-badge text-center mb-4 ${
            user.status === "active" ? "active" : "inactive"
          }`}
        >
          {user.status}
        </span>

        <Link
          to="/changepassword"
          className="btn btn-outline-primary w-100 mb-3 btn-hover"
        >
          <FaKey className="me-2" /> Change Password
        </Link>

        <button
          className="btn btn-danger w-100 mt-auto btn-hover"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" /> Logout
        </button>
      </div>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-grow-1 p-5">
        <div className="details-card p-4 shadow-lg rounded-3 bg-white animate-card">
          <h4 className="fw-bold mb-4">Employee Details</h4>
          <div className="row g-3">
            {/* Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Name</label>
              <div className="input-group input-group-lg">
                <span className="input-group-text">
                  <FaUser />
                </span>
                <input
                  type="text"
                  className="form-control"
                  defaultValue={user.name}
                />
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <div className="input-group input-group-lg">
                <span className="input-group-text">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="form-control"
                  defaultValue={user.email}
                />
              </div>
            </div>

            {/* Employee ID */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Employee ID</label>
              <div className="input-group input-group-lg">
                <span className="input-group-text">
                  <FaIdBadge />
                </span>
                <input
                  type="text"
                  className="form-control"
                  value={user.employeeId}
                  disabled
                />
              </div>
            </div>
          </div>

          <button className="btn btn-primary mt-4 w-100 btn-hover">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
