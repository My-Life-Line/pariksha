import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate()
  function handleLogout(){

  localStorage.removeItem(
    "isLoggedIn"
  )

  localStorage.removeItem(
    "role"
  )

  navigate("/")

}

  return (

    <nav className="navbar">

      <div className="nav-links">

        <Link to="/">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/assessment">
          Assessment
        </Link>

        <Link to="/interview">
          Interview
        </Link>
        <Link to="/profile">
  Profile
</Link>

      </div>

      <div className="nav-right">

  <button
    className="theme-btn"

    onClick={() =>
      setDarkMode(!darkMode)
    }
  >

    {
      darkMode
      ? "☀"
      : "🌙"
    }

  </button>

  <button
    onClick={handleLogout}
  >

    Logout

  </button>

</div>

    </nav>

  )

}

export default Navbar