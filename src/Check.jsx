import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Removed unused 'Await'

const Check = () => {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  // ✅ Fixed: Use e.target.name as the key
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value // ✅ Was [e.target.value] → wrong!
    });
  };

  console.log(form.email, form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Fixed: Proper validation
    if (!form.email || !form.password) {
      alert("All fields are required");
      return; // Stop execution
    }

    try {
      const res = await axios.post("http://localhost:8080/auth/login", form);

      // ✅ Save token
      localStorage.setItem("token", res.data.token);
      console.log("Login successful, token saved");

      // ✅ Navigate to dashboard or home, not back to signin
      navigate("/dashboard"); // or "/"

    } catch (error) {
      // ✅ Handle error gracefully
      if (error.response) {
        alert(error.response.data.message || "Login failed");
      } else {
        alert("Network error or server unreachable");
      }
      console.log("Error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          placeholder="Password" // ✅ Fixed placeholder
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button> {/* ✅ Added submit button */}
      </form>
    </div>
  );
};

export default Check;