import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">Reportar Bache</NavLink>
      <NavLink to="/denuncias">Ver Denuncias</NavLink>
    </nav>
  )
}
