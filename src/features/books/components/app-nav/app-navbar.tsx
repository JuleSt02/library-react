import { Link } from "react-router";
import "./app-navbar.css";

export const AppNav = () => {
  return (
    <nav className="home-nav">
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/books/new">Add new Book</Link>
      <Link to="/auth/register">Register</Link>
      <Link to="/auth/login">Login</Link>
      <button type="submit" onClick="logOutHandler">
        Logout
      </button>
    </nav>
  );
};
