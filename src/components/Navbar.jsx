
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
      console.log(err)
    }
  }

  return (
    <div className="navbar bg-base-200 shadow-sm px-4 md:px-8">

      {/* Brand Logo */}
      <div className="flex-1">
        <a className="text-2xl font-bold tracking-tight cursor-pointer">
          <span className="text-primary">{"</>"}</span> devsang
          <span className="text-primary">.</span>
        </a>
      </div>

      {/* Right Section */}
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
            <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-200">
              <img
                alt={`${user.firstName}'s profile`}
                src={user.photoUrl}
              />
            </div>
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-4 w-52 p-2 shadow-lg border border-base-300"
          >
            <li className="menu-title">
              {user.firstName} {user.lastName}
            </li>

            <li><Link to="/profile/view">Profile</Link></li>
            <li><a>Connections</a></li>
            <li><a>Requests</a></li>

            <li className="border-t border-base-300 mt-2 pt-2">
              <Link to="/logout" className="text-error" onClick={handleLogout}>Logout</Link>
            </li>
          </ul>
        </div>

      </div>}
    </div>
  );
}

export default Navbar;
