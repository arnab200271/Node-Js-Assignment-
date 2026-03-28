import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Admindahsboard";
import EmployeeDashboard from "../pages/Employedashboard/Empdashboard";
import ChangePasswordForm from "../pages/Passwordchange/Changepassword";
export const Routing = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/empdashboard" element={<EmployeeDashboard />} />
          <Route path="/changepassword" element={<ChangePasswordForm />} />
        </Routes>
      </Router>
    </div>
  );
};
