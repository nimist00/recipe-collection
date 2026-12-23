import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
            The Recipe Book
            </Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/recipes">Recipes</Link>
                <Link to="/add-recipe">Add Recipe</Link>
                <Link to="/login">Login</Link>
            </div>
        </nav>
    );
};

export default Navbar;