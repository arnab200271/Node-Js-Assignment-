import React from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "../css/style.css";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slice/empmanageSlice";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const form = useForm();
  const { register, handleSubmit, formState } = form;
  const dispatch = useDispatch();
  const { error, isLoading, user } = useSelector((state) => state.emp);
  const navigate = useNavigate();
  const onSubmit = (data) => {
    console.log("submitdata", data);
    const submissondata = {
      email: data.email,
      password: data.password,
    };

    dispatch(loginUser(submissondata))
      .unwrap()

      .then((res) => {
        console.log("submisson successfully", res);
        alert("submisson successfully");
        const role = res?.user.role;
        localStorage.setItem("user", JSON.stringify(res.user));
        if (role === "admin") {
          navigate("/dashboard");
        } else if (role === "employee") {
          navigate("/empdashboard");
        }
      })
      .catch((error) => {
        console.log("an error ocuard", error);
        alert("faild");
      });
  };
  return (
    <div className="login-container d-flex align-items-center justify-content-center">
      <div className="login-card shadow-lg p-4">
        <h2 className="text-center mb-4 login-title">Welcome Back 👋</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="mb-3 input-group custom-input">
            <span className="input-group-text">
              <FaEnvelope />
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              {...register("email", {
                required: true,
              })}
            />
          </div>

          {/* Password */}
          <div className="mb-3 input-group custom-input">
            <span className="input-group-text">
              <FaLock />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
          </div>

          {/* Remember + Forgot */}
          <div className="d-flex justify-content-between mb-3">
            <div>
              <input type="checkbox" /> <small>Remember me</small>
            </div>
            <small className="forgot-link">Forgot Password?</small>
          </div>

          {/* Button */}
          <button
            className="btn login-btn w-100 d-flex justify-content-center align-items-center gap-2"
            type="submit"
          >
            <span className="btn-text">Login</span>

            {/* Spinner (hide/show later with logic) */}
            <span className="spinner-border spinner-border-sm d-none"></span>
          </button>

          {/* Footer */}
          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <span className="register-link">Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
