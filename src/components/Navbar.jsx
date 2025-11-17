import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
            <Link className="navbar-brand" to="/">Mini Store</Link>

            <div className="collapse navbar-collapse">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/about">Chi siamo</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/products">Prodotti</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}