import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthForm.css";

function AuthForm() {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePassword = (password) => password.length === 6;
  const validateName = (name) => name.trim().length > 0;
  const validateConfirmPassword = (p, c) => p === c;

  const isValid = {
    name: validateName(formData.name),
    email: validateEmail(formData.email),
    password: validatePassword(formData.password),
    confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),
  };

  const saveUser = (user) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
  };

  const findUser = (email) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    return users.find((u) => u.email === email);
  };

  const validateUser = (email, password) => {
    const user = findUser(email);
    return user && user.password === password ? user : null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (mode === "forgot") {
      if (!validateEmail(formData.email)) {
        setError("Please enter a valid email.");
        return;
      }
      const user = findUser(formData.email);
      if (!user) {
        setError("Email not found.");
        return;
      }
      setSuccess(`Your password is: ${user.password}`);
      return;
    }

    if (mode === "signup") {
      if (!isValid.name || !isValid.email || !isValid.password || !isValid.confirmPassword) {
        setError("Please fill all fields correctly.");
        return;
      }

    if (findUser(formData.email)) {
        setError("User already exists.Now login");
        return;
      }

    saveUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      setTouched({});
      setSuccess("Signup successful! Please login.");
      setMode("login");
      return;
    }

    if (mode === "change") {
      if (!validateEmail(formData.email) || !validatePassword(formData.newPassword)) {
        setError("Enter a valid email and 6-character new password.");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const userIndex = users.findIndex(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (userIndex === -1) {
        setError("Email or current password is incorrect.");
        return;
      }

      if (formData.newPassword !== formData.confirmNewPassword) {
        setError("New passwords do not match.");
        return;
      }

      users[userIndex].password = formData.newPassword;
      localStorage.setItem("users", JSON.stringify(users));

      setSuccess("Password changed successfully! Please login.");
      setMode("login");
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      return;
    }

    if (!isValid.email || !isValid.password) {
      setError("Enter valid email and password.");
      return;
    }

    const user = validateUser(formData.email, formData.password);
    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    setSuccess("Login successful!");
    setTimeout(() => navigate("/welcome"), 1000);
  };

  return (
    <div className="form-container">
      <h2>
        {mode === "signup"
          ? "Signup Form"
          : mode === "forgot"
          ? "Reset Password"
          : mode === "change"
          ? "Change Password"
          : "Login Form"}
      </h2>

      {mode !== "forgot" && mode !== "change" && (
        <div className="tab">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
              setSuccess("");
            }}
          >
            Login
          </button>
          <button
            className={mode === "signup" ? "active" : ""}
            onClick={() => {
              setMode("signup");
              setError("");
              setSuccess("");
            }}
          >
            Signup
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {mode === "signup" && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.name ? (isValid.name ? "valid" : "invalid") : ""}
            />
            {touched.name && !isValid.name && (
              <p className="input-msg">Name is required.</p>
            )}
          </>
        )}

        {(mode === "login" || mode === "signup") && (
          <>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email ? (isValid.email ? "valid" : "invalid") : ""}
            />
            {touched.email && !isValid.email && (
              <p className="input-msg">Invalid email address.</p>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password (6 characters only)"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={
                touched.password ? (isValid.password ? "valid" : "invalid") : ""
              }
            />
            {touched.password && !isValid.password && (
              <p className="input-msg">Password must be exactly 6 characters.</p>
            )}
          </>
        )}

        {mode === "signup" && (
          <>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={
                touched.confirmPassword
                  ? isValid.confirmPassword
                    ? "valid"
                    : "invalid"
                  : ""
              }
            />
            {touched.confirmPassword && !isValid.confirmPassword && (
              <p className="input-msg">Passwords do not match.</p>
            )}
          </>
        )}

        {mode === "login" && (
          <div className="forgot">
            <small onClick={() => setMode("forgot")}>Forgot password?</small> |{" "}
            <small onClick={() => setMode("change")}>Change password</small>
          </div>
        )}

        {mode === "forgot" && (
          <input
            type="email"
            name="email"
            placeholder="Enter your registered email"
            value={formData.email}
            onChange={handleChange}
          />
        )}

        {mode === "change" && (
          <>
            <input
              type="email"
              name="email"
              placeholder="Registered Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Current Password"
              value={formData.password}
              onChange={handleChange}
            />
            <input
              type="password"
              name="newPassword"
              placeholder="New Password (6 characters)"
              value={formData.newPassword}
              onChange={handleChange}
            />
            <input
              type="password"
              name="confirmNewPassword"
              placeholder="Confirm New Password"
              value={formData.confirmNewPassword}
              onChange={handleChange}
            />
          </>
        )}

        <button type="submit">
          {mode === "signup"
            ? "Signup"
            : mode === "forgot"
            ? "Reset Password"
            : mode === "change"
            ? "Change Password"
            : "Login"}
        </button>

        {mode === "login" && (
          <p className="switch-msg">
            Not a member? <span onClick={() => setMode("signup")}>Signup now</span>
          </p>
        )}

        {mode === "forgot" && (
          <p className="switch-msg">
            Back to <span onClick={() => setMode("login")}>Login</span>
          </p>
        )}

        {mode === "change" && (
          <p className="switch-msg">
            Back to <span onClick={() => setMode("login")}>Login</span>
          </p>
        )}

        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}
      </form>
    </div>
  );
}

export default AuthForm;
