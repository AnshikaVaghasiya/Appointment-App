import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit login data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const user = data.user || data; // fallback if backend sends full user directly
        const token = data.token || "";

        // ✅ Store user info and token
        localStorage.setItem("user", JSON.stringify(user));
        if (token) {
          localStorage.setItem("token", token);
        }

        alert(`Welcome, ${user.name}`);
        console.log("User Data:", user);
        console.log("userType:", user.userType);
        console.log("Token:", token);

        // ✅ Redirect based on userType
        if (user.userType === "doctor") {
          navigate("/doctorDashboard");
        } else if (user.userType === "patient") {
          navigate("/");
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div className="mx-auto flex justify-center items-center">
      <div className=" shadow-md shadow-indigo-300 rounded-lg p-6 w-64 md:w-full my-32 md:my-40 bg-white max-w-sm">
        <h2 className="text-xl md:text-2xl font-bold mb-6 text-center text-blue-600">
          Login
        </h2>

        {/* FORM START */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full text-sm md:text-md md:px-4 md:py-2 px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full text-sm md:text-md md:px-4 md:py-2 px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-700 text-white md:py-2 md:px-4 px-2 py-2 rounded transition"
          >
            Login
          </button>
        </form>
        {/* FORM END */}

        {/* Sign up link */}
        <p className="md:text-sm text-xs text-gray-600 text-center mt-4">
          Don't have an account?{" "}
          <Link to="/Signup" className="text-indigo-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
