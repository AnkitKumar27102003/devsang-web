import { removeUser } from "../features/userSlice";
import { apiError, isSessionError } from "../utils/apiResponse";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed, removeUserFromFeed } from "../features/feedSlice";
import UserCard from "../components/Usercard";

const Feed = () => {

    const feed = useSelector((store) => store.feed);
    const dispatch = useDispatch();

    const [attempt, setAttempt] = useState(0);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState("");
    const loading = feed === null && !error;
    const action = useRef(null);

    useEffect(() => {
        if (feed !== null) return;
        const controller = new AbortController();
        const { signal } = controller;
        axios.get(BASE_URL + "/feed", { withCredentials: true, signal })
            .then(({ data }) => {
                if (signal.aborted) return;
                const developers = Array.isArray(data) ? data : data?.data;
                if (!Array.isArray(developers) || developers.some(user => !user?._id)) {
                    setError("Unexpected feed response. Expected developers with IDs.");
                    return;
                }
                dispatch(addFeed(developers));
            })
            .catch(err => {
                if (signal.aborted) return;
                if (isSessionError(err)) dispatch(removeUser());
                else setError(apiError(err, "Unable to load developers. Please try again."));
            });
        return () => controller.abort();
    }, [dispatch, feed, attempt]);

    useEffect(() => () => action.current?.abort(), []);

    const handleRequest = async (status, userId) => {
        if (action.current) return;
        const controller = new AbortController();
        action.current = controller;
        setActionLoading(true);
        setError("");
        try {
            const { data } = await axios.post(
                BASE_URL + "/request/send/" + status + "/" + encodeURIComponent(userId),
                {},
                { withCredentials: true, signal: controller.signal }
            );
            if (controller.signal.aborted) return;
            if (data?.success === false || data?.error) {
                setError("Unable to process your request. Please try again.");
                return;
            }
            dispatch(removeUserFromFeed(userId));
        } catch (err) {
            if (controller.signal.aborted) return;
            if (isSessionError(err)) dispatch(removeUser());
            else setError(apiError(err, "Unable to process your request. Please try again."));
        } finally {
            action.current = null;
            setActionLoading(false);
        }
    };
    return (
        <div className="flex flex-col items-center px-4 py-8 sm:py-12">

            {/* Page Heading */}
            <div className="text-center mb-8">

                <h1 className="text-3xl sm:text-4xl font-bold">
                    Discover Developers
                    <span className="text-primary">.</span>
                </h1>

                <p className="text-base-content/60 mt-2">
                    Find your next coding partner.
                </p>

            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="alert alert-error alert-soft max-w-sm mb-5"
                >
                    <span>{error}</span>

                    {!feed && (
                        <button
                            onClick={() => { setError(""); setAttempt(value => value + 1); }}
                            className="btn btn-sm"
                            disabled={loading}
                        >
                            Retry
                        </button>
                    )}
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center gap-4 py-20">

                    <span className="loading loading-spinner loading-lg text-primary"></span>

                    <p className="text-base-content/60">
                        Finding developers for you...
                    </p>

                </div>
            )}

            {/* Developer Card */}
            {!loading && feed?.length > 0 && (
                <UserCard
                    key={feed[0]._id}
                    user={feed[0]}
                    onAction={handleRequest}
                    loading={actionLoading}
                />
            )}

            {/* Empty Feed */}
            {!loading && feed?.length === 0 && (
                <div className="card w-full max-w-sm bg-base-200 border border-base-300 shadow-lg">

                    <div className="card-body items-center text-center py-12">

                        <div className="text-5xl mb-3">
                            🎉
                        </div>

                        <h2 className="card-title text-2xl">
                            You're all caught up!
                        </h2>

                        <p className="text-base-content/60">
                            No more developers to discover right now.
                            Check back later for new connections.
                        </p>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Feed;
