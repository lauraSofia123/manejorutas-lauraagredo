import { Link } from "react-router-dom";

function Portafolio() {
  return (
    <div>
      <h1>Portafolio</h1>
      <ul>
        
        <li><Link to="/proyectos/303">Proyecto 303</Link></li>
      </ul>
    </div>
  );
}

export default Portafolio;