import { removeUser } from "../features/userSlice";
import { apiError, isSessionError } from "../utils/apiResponse";

import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addConnection } from "../features/connectionSlice";
import { Link } from "react-router";

const Connections = () => {

    const dispatch = useDispatch();
    const connection = useSelector((store) => store.connection);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        axios.get(BASE_URL + "/user/connections", { withCredentials: true, signal })
            .then(({ data }) => {
                if (!signal.aborted) dispatch(addConnection(data.data));
            })
            .catch(err => {
                if (signal.aborted) return;
                if (isSessionError(err)) dispatch(removeUser());
                else setError(apiError(err, "Unable to fetch connections. Please try again."));
            })
            .finally(() => {
                if (!signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [dispatch, attempt]);

    function handleConnection() {
        setLoading(true);
        setError("");
        setAttempt(value => value + 1);
    }

    // Search connections by name or skills
    const filteredConnections = (connection || []).filter((user) => {

        const query = search.trim().toLowerCase();

        const fullName =
            `${user.firstName || ""} ${user.lastName || ""}`.toLowerCase();

        const skills = (user.skills || []).join(" ").toLowerCase();

        return fullName.includes(query) || skills.includes(query);
    });

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">

            {/* Page Heading */}
            <div className="text-center mb-10">

                <h1 className="text-3xl sm:text-4xl font-bold">
                    My Connections
                    <span className="text-primary">.</span>
                </h1>

                <p className="text-base-content/60 mt-2">
                    Great things are built together.
                </p>

            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center gap-4 py-20">

                    <span className="loading loading-spinner loading-lg text-primary"></span>

                    <p className="text-base-content/60">
                        Loading your connections...
                    </p>

                </div>
            )}

            {/* Error State */}
            {!loading && error && (
                <div role="alert" className="alert alert-error alert-soft">

                    <span>{error}</span>

                    <button
                        onClick={handleConnection}
                        className="btn btn-sm"
                    >
                        Retry
                    </button>

                </div>
            )}

            {/* Empty Connections */}
            {!loading && !error && connection?.length === 0 && (

                <div className="card bg-base-200 border border-base-300 max-w-md mx-auto shadow-lg">

                    <div className="card-body items-center text-center py-12">

                        <div className="text-5xl mb-4">
                            🤝
                        </div>

                        <h2 className="text-2xl font-bold">
                            No connections yet
                        </h2>

                        <p className="text-base-content/60">
                            Discover amazing developers and start
                            building meaningful connections.
                        </p>

                        <Link
                            to="/feed"
                            className="btn btn-primary mt-4"
                        >
                            Discover Developers →
                        </Link>

                    </div>

                </div>
            )}

            {/* Connections List */}
            {!loading && !error && connection?.length > 0 && (

                <>

                    {/* Connection Count and Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                        <div className="flex items-center gap-2">

                            <h2 className="text-lg font-semibold">
                                Your Network
                            </h2>

                            <span className="badge badge-primary badge-soft">
                                {connection.length}
                            </span>

                        </div>

                        <input
                            type="search"
                            placeholder="Search name or skill..."
                            className="input input-bordered w-full sm:w-72"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search connections"
                        />

                    </div>

                    {/* Connection Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

                        {filteredConnections.map((user) => (

                            <div
                                key={user._id}
                                className="card bg-base-200 border border-base-300 shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 motion-safe:hover:-translate-y-1"
                            >

                                <div className="card-body p-5 gap-4">

                                    {/* Profile Information */}
                                    <div className="flex items-center gap-4">

                                        <div className="avatar shrink-0">

                                            <div className="w-16 sm:w-20 rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-base-200">

                                                <img
                                                    src={
                                                        user.photoUrl ||
                                                        "https://geographyandyou.com/images/user-profile.png"
                                                    }
                                                    alt={`${user.firstName}'s profile`}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.currentTarget.onerror = null;
                                                        e.currentTarget.src =
                                                            "https://geographyandyou.com/images/user-profile.png";
                                                    }}
                                                />

                                            </div>

                                        </div>

                                        <div className="min-w-0">

                                            <h2 className="text-xl font-bold break-words">

                                                {user.firstName} {user.lastName}

                                                {user.age ? `, ${user.age}` : ""}

                                            </h2>

                                            {user.gender && (
                                                <p className="text-sm capitalize text-base-content/50">
                                                    {user.gender}
                                                </p>
                                            )}

                                            <div className="badge badge-success badge-soft badge-sm mt-2">
                                                ✓ Connected
                                            </div>

                                        </div>

                                    </div>

                                    {/* About */}
                                    <p className="text-sm text-base-content/70 line-clamp-3 break-words">

                                        {user.about ||
                                            "This developer hasn't added a bio yet."}

                                    </p>

                                    {/* Technical Skills */}
                                    <div>

                                        <h3 className="text-sm font-semibold mb-2">
                                            Technical Skills
                                        </h3>

                                        <div className="flex flex-wrap gap-2">

                                            {user.skills?.length > 0 ? (

                                                user.skills.map((skill, index) => (

                                                    <span
                                                        key={`${skill}-${index}`}
                                                        className="badge badge-primary badge-outline"
                                                    >
                                                        {skill}
                                                    </span>

                                                ))

                                            ) : (

                                                <span className="text-sm text-base-content/50">
                                                    No skills added yet.
                                                </span>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* No Search Results */}
                    {filteredConnections.length === 0 && (

                        <div className="text-center py-16">

                            <div className="text-4xl mb-4">
                                🔍
                            </div>

                            <h2 className="text-xl font-semibold">
                                No matching connections
                            </h2>

                            <p className="text-base-content/60 mt-2">
                                Try searching with another name or skill.
                            </p>

                            <button
                                onClick={() => setSearch("")}
                                className="btn btn-outline btn-primary mt-4"
                            >
                                Clear Search
                            </button>

                        </div>

                    )}

                </>

            )}

        </div>
    );
};

export default Connections;
