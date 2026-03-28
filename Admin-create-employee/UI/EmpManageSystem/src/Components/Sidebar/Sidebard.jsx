import React from "react";
import { FaUsers, FaPlus,FaSignOutAlt } from "react-icons/fa";
import "../../css/style.css";
import { useNavigate } from "react-router-dom";
const Sidebar = ({ openModal }) => {
  const navigate = useNavigate()
  const handleLogout = ()=>{
     localStorage.removeItem("token")
      navigate("/")
  }
  return (
    <div className="sidebar p-3">
      <h4 className="text-white mb-4">Admin Panel</h4>

      <ul className="list-unstyled">
        <li className="mb-3 sidebar-item active text-center">
          <FaUsers /> <span>All Employees</span>
        </li>

        <li className="mb-3 sidebar-item">
          <button className="sidebar-btn" onClick={openModal}>
            <FaPlus /> Create Employee
          </button>
        </li>
        <li className="mb-3 sidebar-item">
          <button
            className="btn btn-success w-100 mt-auto btn-hover"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-2" /> Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
