import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext.jsx";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // Login states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Forgot Password states
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isResetting, setIsResetting] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Handle Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoggingIn(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
      );

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        login(response.data.user);

        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.error || "Login failed");
      } else if (error.code === "ECONNREFUSED") {
        setError("Backend server is not running. Please start the server.");
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Forgot Password
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!resetEmail) {
      setError("Please enter your email");
      return;
    }
    if (!newPassword) {
      setError("Please enter new password");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsResetting(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/reset-password",
        {
          email: resetEmail,
          newPassword: newPassword,
        },
      );

      if (response.data.success) {
        setSuccess(response.data.message);
        setResetEmail("");
        setNewPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          setShowForgotPassword(false);
          setSuccess("");
        }, 3000);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.error);
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6">
      <h2 className="font-sevillana text-3xl text-white">
        Employee Management System
      </h2>

      <div className="border shadow p-6 w-80 bg-white">
        {!showForgotPassword ? (
          // LOGIN FORM
          <>
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            {success && (
              <p className="text-green-500 text-sm mb-2">{success}</p>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border"
                  placeholder="Enter your Email here"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoggingIn}
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700">Password</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border"
                  placeholder="*********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoggingIn}
                />
              </div>

              <div className="mb-4 flex justify-between items-center">
                <label className="inline-flex items-center">
                  <input type="checkbox" className="form-checkbox" />
                  <span className="ml-2 text-gray-700">Remember Me</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setError("");
                    setSuccess("");
                  }}
                  className="text-teal-600 hover:text-teal-800"
                  disabled={isLoggingIn}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="mb-4">
                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className={`w-full bg-teal-600 text-white py-2 px-4 hover:bg-teal-700 ${isLoggingIn ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isLoggingIn ? "Logging in..." : "Login"}
                </button>
              </div>
            </form>
          </>
        ) : (
          // FORGOT PASSWORD FORM
          <>
            <div className="mb-4">
              <button
                onClick={() => {
                  setShowForgotPassword(false);
                  setError("");
                  setSuccess("");
                }}
                className="text-gray-500 hover:text-gray-700 text-sm mb-2"
                disabled={isResetting}
              >
                ← Back to Login
              </button>
              <h2 className="text-2xl font-bold">Reset Password</h2>
            </div>

            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            {success && (
              <p className="text-green-500 text-sm mb-2">{success}</p>
            )}

            <form onSubmit={handleForgotPassword}>
              <div className="mb-4">
                <label className="block text-gray-700">Your Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border"
                  placeholder="Enter your registered email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  disabled={isResetting}
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700">New Password</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  disabled={isResetting}
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700">Confirm Password</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={isResetting}
                />
              </div>

              <div className="mb-4">
                <button
                  type="submit"
                  disabled={isResetting}
                  className={`w-full bg-teal-600 text-white py-2 px-4 hover:bg-teal-700 ${isResetting ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isResetting ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
