
function Navbar() {
  const user = {
    firstName: "Ankit",
    lastName: "Kumar",
    photoUrl: "https://geographyandyou.com/images/user-profile.png",
  };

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
      <div className="flex items-center gap-4">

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

            <li><a>Profile</a></li>
            <li><a>Connections</a></li>
            <li><a>Requests</a></li>

            <li className="border-t border-base-300 mt-2 pt-2">
              <a className="text-error">Logout</a>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Navbar;
