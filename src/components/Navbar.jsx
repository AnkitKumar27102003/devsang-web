
import ProfileAvatar from "./ProfileAvatar";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from 'react-router';
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../features/userSlice";

function Navbar() {

  const user = useSelector((store) => store.user)
  const dispatch = useDispatch();
  const navigate = useNavigate()
  
  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout",{}, {
        withCredentials: true
      })
      dispatch(removeUser())
      return navigate("/login")
    }
    catch(err){
      console.warn("Logout failed", err.response?.status ?? "Network error")
    }
  }

  return (
    <div className="navbar bg-base-200 shadow-sm px-4 md:px-8">

      {/* Brand Logo */}
      <div className="flex-1">
        <Link to="/feed" className="text-lg sm:text-2xl font-bold tracking-tight cursor-pointer">
          <span className="text-primary">{"</>"}</span> devsang
          <span className="text-primary">.</span>
        </Link>
      </div>

      {!user && (
        <nav aria-label="Account" className="flex items-center gap-1 sm:gap-2">
          <Link to="/login" className="btn btn-ghost btn-sm min-h-10 px-2">Login</Link>
          <Link to="/signup" className="btn btn-primary btn-sm min-h-10 px-3">Sign up</Link>
        </nav>
      )}
      {user && <div className="flex items-center gap-4">

        {/* Welcome Message */}
        <span className="hidden sm:block text-sm font-medium">
          Welcome, {user.firstName} 👋
        </span>

        {/* Profile Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
            aria-label="Open profile menu"
          >
            <div className="size-10 overflow-hidden rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-200">
              <ProfileAvatar user={user} />
            </div>
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-4 w-52 p-2 shadow-lg border border-base-300"
          >
            <li className="menu-title">
              {user.firstName} {user.lastName}
            </li>

            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/connections">Connections</Link></li>
            <li><Link to="/requests">Requests</Link></li>
            <li>
                <Link to="/premium">
                 <span className="text-warning">👑</span>
                  Premium Membership
                <span className="badge badge-primary badge-sm">
                  New
                </span>
                </Link>
            </li>

            <li className="border-t border-base-300 mt-2 pt-2">
              <button type="button" className="text-error" onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </div>

      </div>}
    </div>
  );
}

export default Navbar;
