import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "patient",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    console.log('Form data:', form);
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          confirmPassword: form.confirmPassword,
          userType: form.userType,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <div className="mx-auto md:w-full h-full md:py-32 bg-blue-50 flex justify-center -mt-60 md:-mt-0 items-center">
       <div className="bg-white shadow-md shadow-indigo-300 rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center text-blue-600">
          Register
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3 md:mb-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full md:px-4 md:py-2 px-2 py-1 text-sm md:text-md border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Email */}
          <div className="mb-3 md:mb-4">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full md:px-4 md:py-2 px-2 py-1 text-sm md:text-md border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* User Type */}
          <div className="mb-3 md:mb-4">
            <select
              name="userType"
              value={form.userType}
              onChange={handleChange}
              required
              className="w-full md:px-4 md:py-2 px-2 py-1 text-sm md:text-md border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Password */}
          <div className="mb-3 md:mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full md:px-4 md:py-2 px-2 py-1 text-sm md:text-md border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="mb-3 md:mb-4 relative">
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="w-full md:px-4 md:py-2 px-2 py-1 text-sm md:text-md border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-700 text-white py-0.5 md:py-2 px-2 rounded transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center mt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
      </div>
    </div>
  );
};

export default Register;
