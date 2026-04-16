import { Outlet, Link } from "react-router-dom"

function MainLayout({ user }) {
  return (
    <div>

      <nav style={{ padding: "10px", background: "#1976d2", color: "white" }}>
        
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>
          Home
        </Link>

        <Link to="/login" style={{ color: "white", marginRight: "15px" }}>
          Login
        </Link>

        {user && (
          <span>
            Logged as: {user.email}
          </span>
        )}

      </nav>

      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>

    </div>
  )
}

export default MainLayout