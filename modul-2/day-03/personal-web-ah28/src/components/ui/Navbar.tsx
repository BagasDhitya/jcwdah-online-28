import { NavLink } from "react-router-dom"

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <NavLink to={"/"} className="brand">
                    PersonalWeb
                </NavLink>
                <nav>
                    <ul className="nav-links">
                        <li>
                            <NavLink to={"/"} className="nav-link" >
                                Main
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to={"/profile"} className="nav-link" >
                                Profile
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to={'/demo-counter'} className="nav-link">
                                Demo Counter
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}
