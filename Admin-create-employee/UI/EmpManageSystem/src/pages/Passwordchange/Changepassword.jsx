import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FaKey, FaLock } from "react-icons/fa";
import { changeEmployeePassword } from "../../redux/slice/empmanageSlice";
import "../../css/style.css";
import { useNavigate } from "react-router-dom";
const ChangePasswordForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, passwordStatus, error } = useSelector(
    (state) => state.emp,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    dispatch(changeEmployeePassword(data))
      .unwrap()
      .then((res) => {
        console.log("password chanage successfully", res);
        alert("Password change successfully");
        navigate("/empdashboard");
      })
      .catch((error) => {
        console.log("password change faild", error);
        alert("faild to chanage password");
        navigate("/changepassword");
      });
    reset(); // clear the form after submit
  };

  return (
    <div className="login-container d-flex align-items-center justify-content-center">
      <div className="login-card shadow-lg p-4">
        <h2 className="text-center mb-4 login-title">Change Password 🔒</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Old Password */}
          <div className="mb-3 input-group custom-input">
            <span className="input-group-text">
              <FaKey />
            </span>
            <input
              type="password"
              className={`form-control ${errors.oldPassword ? "is-invalid" : ""}`}
              placeholder="Enter your old password"
              {...register("oldPassword", {
                required: "Old password is required",
              })}
            />
            {errors.oldPassword && (
              <div className="invalid-feedback">
                {errors.oldPassword.message}
              </div>
            )}
          </div>

          {/* New Password */}
          <div className="mb-3 input-group custom-input">
            <span className="input-group-text">
              <FaLock />
            </span>
            <input
              type="password"
              className={`form-control ${errors.newPassword ? "is-invalid" : ""}`}
              placeholder="Enter your new password"
              {...register("newPassword", {
                required: "New password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.newPassword && (
              <div className="invalid-feedback">
                {errors.newPassword.message}
              </div>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn login-btn w-100 d-flex justify-content-center align-items-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? "Updating..." : "Change Password"}
          </button>

          {/* Status Messages */}
          {passwordStatus && (
            <p className="text-success mt-3 text-center">{passwordStatus}</p>
          )}
          {error && <p className="text-danger mt-3 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordForm;
