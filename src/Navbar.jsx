import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Dashboard</NavLink> |{" "}
      <NavLink to="/servicios">Servicios</NavLink> |{" "}
      <NavLink to="/portafolio">Portafolio</NavLink> |{" "}
      <NavLink to="/soporte">Soporte</NavLink>
    </nav>
  );
}

export default Navbar;