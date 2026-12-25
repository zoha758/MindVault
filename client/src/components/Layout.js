import { Navigate, NavLink, useNavigate } from "react-router-dom";
import Brand from "./Brand";

export default function Layout({ children }) {
  const navigate = useNavigate();
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <header className="topbar">
        <Brand />
        <nav>
          <NavLink to="/dashboard">Documents</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/qa">Ask</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button className="link" onClick={logout}>Log out</button>
        </nav>
      </header>
      <main className="page">{children}</main>
    </>
  );
}
