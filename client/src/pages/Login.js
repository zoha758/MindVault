import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Brand from "../components/Brand";
import { loginUser } from "../utils/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="auth">
      <aside><Brand large /><p>Your team’s knowledge, kept in one place.</p></aside>
      <form onSubmit={handleSubmit}>
        <h1>Log in</h1>
        {error && <p className="error" role="alert">{error}</p>}
        <label>Email<input type="email" name="email" onChange={handleChange} required /></label>
        <label>Password<input type="password" name="password" onChange={handleChange} required /></label>
        <button className="btn" type="submit">Log in</button>
        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
