
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addRequest, removeRequest } from '../features/requestSlice'

const Requests = () => {

    const dispatch = useDispatch();
    const requests = useSelector((store) => store.request);

    const [loading, setLoading] = useState(true);
    const [reviewLoading, setReviewLoading] = useState(null);
    const [error, setError] = useState("");

    // Fetch received connection requests
    const handleRequests = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await axios.get(
                BASE_URL + "/user/requests/received", {
                    withCredentials: true
                }
            )

            dispatch(addRequest(res.data.connectionRequests))
        }
        catch(err) {
            console.log(err)

            setError(
                err.response?.data?.message ||
                (typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to fetch connection requests.")
            )
        }
        finally {
            setLoading(false);
        }
    }

    // Accept or Reject connection request
    const handleReviewRequest = async (status, requestId) => {
        try {
            setReviewLoading({ requestId, status });
            setError("");

            await axios.post(
                BASE_URL + "/request/review/" + status + "/" + requestId,
                {},
                {
                    withCredentials: true
                }
            )

            dispatch(removeRequest(requestId))
        }
        catch(err) {
            console.log(err)

            setError(
                err.response?.data?.message ||
                (typeof err.response?.data === "string"
                    ? err.response.data
                    : "Unable to review connection request.")
            )
        }
        finally {
            setReviewLoading(null);
        }
    }

    useEffect(() => {
        handleRequests();
    }, [])

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">

            {/* Page Heading */}
            <div className="text-center mb-10">

                <h1 className="text-3xl sm:text-4xl font-bold">
                    Connection Requests
                    <span className="text-primary">.</span>
                </h1>

                <p className="text-base-content/60 mt-2">
                    Discover who wants to connect with you.
                </p>

            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center gap-4 py-20">

                    <span className="loading loading-spinner loading-lg text-primary"></span>

                    <p className="text-base-content/60">
                        Loading connection requests...
                    </p>

                </div>
            )}

            {/* Error Message */}
            {!loading && error && (
                <div role="alert" className="alert alert-error mb-6">

                    <span>{error}</span>

                    <button
                        className="btn btn-sm"
                        onClick={handleRequests}
                    >
                        Refresh
                    </button>

                </div>
            )}

            {/* Empty Requests */}
            {!loading && !error && requests?.length === 0 && (

                <div className="card bg-base-200 border border-base-300 max-w-md mx-auto shadow-sm">

                    <div className="card-body items-center text-center py-12">

                        <div className="text-5xl mb-3">
                            📩
                        </div>

                        <h2 className="text-2xl font-bold">
                            No Connection Requests
                        </h2>

                        <p className="text-base-content/60">
                            New connection requests will appear here.
                            Keep discovering amazing developers.
                        </p>

                    </div>

                </div>
            )}

            {/* Connection Requests */}
            {!loading && requests?.length > 0 && (

                <>

                    {/* Request Count */}
                    <div className="flex items-center gap-3 mb-6">

                        <h2 className="text-lg font-semibold">
                            Pending Requests
                        </h2>

                        <span className="badge badge-primary">
                            {requests.length}
                        </span>

                    </div>

                    {/* Request Cards */}
                    <div className="flex flex-col gap-4">

                        {requests.map((request) => {

                            const {
                                firstName,
                                lastName,
                                photoUrl,
                                age,
                                gender,
                                about,
                                skills
                            } = request.fromUserId || {};

                            return (
                                <div
                                    key={request._id}
                                    className="card bg-base-200 border border-base-300 shadow-sm hover:border-primary/40 transition-all duration-300"
                                >

                                    <div className="card-body p-5">

                                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

                                            {/* Profile Photo */}
                                            <div className="avatar shrink-0">

                                                <div className="w-24 rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-base-200">

                                                    <img
                                                        src={
                                                            photoUrl ||
                                                            "https://geographyandyou.com/images/user-profile.png"
                                                        }
                                                        alt={firstName || "Developer"}
                                                    />

                                                </div>

                                            </div>

                                            {/* Developer Information */}
                                            <div className="flex-1 min-w-0 text-center sm:text-left">

                                                <h2 className="text-xl font-bold">
                                                    {firstName} {lastName}
                                                </h2>

                                                {/* Age and Gender */}
                                                <p className="text-sm text-base-content/60 capitalize">

                                                    {age && `${age} years old`}
                                                    {age && gender && " • "}
                                                    {gender}

                                                </p>

                                                <div className="badge badge-primary badge-outline badge-sm mt-2">
                                                    Wants to connect
                                                </div>

                                                {/* About */}
                                                <p className="text-sm text-base-content/70 mt-3 break-words">
                                                    {about || "No bio added yet."}
                                                </p>

                                                {/* Skills */}
                                                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">

                                                    {skills?.map((skill, index) => (

                                                        <span
                                                            key={index}
                                                            className="badge badge-primary badge-outline"
                                                        >
                                                            {skill}
                                                        </span>

                                                    ))}

                                                </div>

                                                {/* Request Date */}
                                                <p className="text-xs text-base-content/50 mt-4">

                                                    Requested on {
                                                        new Date(request.createdAt)
                                                            .toLocaleDateString("en-IN")
                                                    }

                                                </p>

                                            </div>

                                            {/* Accept and Reject Buttons */}
                                            <div className="flex sm:flex-col gap-2 w-full sm:w-auto">

                                                {/* Accept Button */}
                                                <button
                                                    className="btn btn-primary flex-1 sm:min-w-28"
                                                    disabled={reviewLoading !== null}
                                                    onClick={() =>
                                                        handleReviewRequest(
                                                            "accepted",
                                                            request._id
                                                        )
                                                    }
                                                >

                                                    {reviewLoading?.requestId === request._id &&
                                                     reviewLoading?.status === "accepted" ? (

                                                        <span className="loading loading-spinner loading-sm"></span>

                                                    ) : (
                                                        "Accept"
                                                    )}

                                                </button>

                                                {/* Reject Button */}
                                                <button
                                                    className="btn btn-outline btn-error flex-1 sm:min-w-28"
                                                    disabled={reviewLoading !== null}
                                                    onClick={() =>
                                                        handleReviewRequest(
                                                            "rejected",
                                                            request._id
                                                        )
                                                    }
                                                >

                                                    {reviewLoading?.requestId === request._id &&
                                                     reviewLoading?.status === "rejected" ? (

                                                        <span className="loading loading-spinner loading-sm"></span>

                                                    ) : (
                                                        "Reject"
                                                    )}

                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                </div>
                            )
                        })}

                    </div>

                </>
            )}

        </div>
    )
}

export default Requests
