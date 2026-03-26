import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [registrationId, setRegistrationId] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        registrationId,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      navigate("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Error during login");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-bg-base">
      <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-xl w-[350px] text-text-main">
        <h2 className="text-2xl font-bold text-center mb-6">
          Doctor Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-gray-100 outline-none focus:ring-2 focus:ring-primary/50 text-text-main"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Registration ID"
          className="w-full p-3 mb-4 rounded-lg bg-gray-100 outline-none focus:ring-2 focus:ring-primary/50 text-text-main"
          onChange={(e) => setRegistrationId(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-primary hover:bg-primary/90 text-white p-3 rounded-lg font-bold transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  );
}