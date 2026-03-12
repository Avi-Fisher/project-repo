import { Link, useNavigate } from "react-router-dom"
import "./Navbar.css"

function Navbar() {
    const nav = useNavigate()
  return (
    <>
        <div className="con-navbar">
            <Link to="/">Home</Link>
            <Link to="/login">Log In</Link>
            <h1>Repo System</h1>
        </div>
    
    </>
  )
}

export default Navbar