import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile"; // Profile page for user
import HomePage from "./pages/HomePage"; // Home page
import AddDoc from "./pages/AddDoc";
import EditDoc from "./pages/EditDoc";
import Versions from "./pages/Versions";
import Search from "./pages/Search";
import QA from "./pages/QA";
import Layout from "./components/Layout";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/profile" element={<Layout><Profile /></Layout>} /> {/* Profile Route */}
        <Route path="/add" element={<Layout><AddDoc /></Layout>} />
        <Route path="/edit/:id" element={<Layout><EditDoc /></Layout>} />
        <Route path="/doc/:id/versions" element={<Layout><Versions /></Layout>} />
        <Route path="/search" element={<Layout><Search /></Layout>} />
        <Route path="/qa" element={<Layout><QA /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
