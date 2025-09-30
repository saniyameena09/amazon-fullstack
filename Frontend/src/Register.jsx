import React, { useState } from "react";
import { Link } from "react-router-dom";

function Registration() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      username,
      password,
      email,
      address,
    };
    console.log("Form submitted:", formData);
    setUsername("");
    setPassword("");
    setEmail("");
    setAddress("");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-yellow-500 via-purple-700 to-yellow-500 flex justify-center items-center">
      <form
        className="h-auto w-[90%] max-w-md rounded-xl border-4 bg-gray-900 border-black flex flex-col justify-center items-center p-6"
        onSubmit={handleSubmit}
      >
        <input
          value={username}
          placeholder="Enter your name"
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
        />
        <input
          type="password"
          value={password}
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
        />
        <input
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
        />
        <input
          value={address}
          placeholder="Enter your address"
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border p-2 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Login
        </button>
        <p className="text-white mt-4">
          You have an account? <Link to="/login" className="text-blue-400 underline">Login here</Link>
        </p>
      </form>
    </div>
  );
}

export default Registration;