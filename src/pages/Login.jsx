
import {  useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import axios  from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../features/userSlice";
import { BASE_URL } from "../utils/constants";
import { apiError, readUser } from "../utils/apiResponse";

const Login = () => {

    const [emailId, setEmailId] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const { state } = useLocation()
    const dispatch = useDispatch()


    const handleLogin = async (e) => {
    e.preventDefault();

    try {
        setError("");
        setLoading(true);

        const res = await axios.post(
            BASE_URL +"/login",
            {
                emailId: emailId.trim().toLowerCase(),
                password
            },
            {
                withCredentials: true
            }
        );

        let user = readUser(res.data);
        if (!user) {
            const profile = await axios.get(BASE_URL + "/profile/view", { withCredentials: true });
            user = readUser(profile.data);
        }
        if (!user) {
            setError("Unexpected profile response. Unable to sign in.");
            return;
        }
        dispatch(addUser(user))
        navigate("/feed", { replace: true });

    } catch (err) {
        setError(apiError(err, "Unable to sign in. Please try again."));
    } finally {
        setLoading(false);
    }
};

  return (
    <div className="flex items-center justify-center px-4 py-12 sm:py-16">

      <div className="card w-full max-w-md bg-base-200 shadow-xl border border-base-300">

        <div className="card-body p-6 sm:p-8">

          {/* Logo */}
          <div className="flex justify-center mb-2">
            <div className="bg-primary/10 text-primary rounded-2xl p-4 text-3xl font-bold">
              {"</>"}
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-center">
            Welcome back!
          </h1>

          <p className="text-center text-sm text-base-content/60 mb-4">
            Your next great connection awaits.
          </p>

          {state?.registered && (
            <div role="status" className="alert alert-success alert-soft mb-3">
              Account created successfully! Log in to start discovering developers.
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="emailId"
                className="block text-sm font-medium mb-2"
              >
                Email address
              </label>

              <input
                id="emailId"
                type="email"
                placeholder="developer@example.com"
                className="input input-bordered w-full focus:input-primary"
                autoComplete="email"
                required
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
              >
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  placeholder="Enter your password"
                  className="input input-bordered w-full pr-16 focus:input-primary"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-primary cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? "Hide" : "Show"}

                </button>

              </div>
            </div>

            {/* Login Button */}
            <button
    type="submit"
    disabled={loading}
    className="btn btn-primary w-full mt-2 transition-all duration-200 hover:shadow-lg active:scale-95"
>
    {loading ? (
        <>
            <span className="loading loading-spinner loading-sm"></span>
            Logging in...
        </>
    ) : (
        "Login →"
    )}
</button>
            
{error && (
    <div role="alert" className="alert alert-error alert-soft text-sm">
        <span>{error}</span>
    </div>
)}


          </form>

          <div className="divider"></div>

          {/* Signup Link */}
          <p className="text-center text-sm text-base-content/70">
            New to Devsang?{" "}
            <Link
              to="/signup"
              className="link link-primary link-hover font-semibold"
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>


    </div>
  );
};

export default Login;
