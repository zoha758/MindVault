import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Brand from "../components/Brand";
import { registerUser } from "../utils/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="auth">
      <aside><Brand large /><p>Your team’s knowledge, kept in one place.</p></aside>
      <form onSubmit={handleSubmit}>
        <h1>Create your account</h1>
        {error && <p className="error" role="alert">{error}</p>}
        <label>Name<input type="text" name="name" onChange={handleChange} required /></label>
        <label>Email<input type="email" name="email" onChange={handleChange} required /></label>
        <label>Password (6 or more characters)<input type="password" name="password" onChange={handleChange} required /></label>
        <button className="btn" type="submit">Create account</button>
        <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
