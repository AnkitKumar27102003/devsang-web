
import ProfileAvatar from "./ProfileAvatar";

const UserCard = ({ user, onAction, loading, preview = false }) => {

    const {
        _id,
        firstName,
        lastName,

        age,
        gender,
        about,
        skills
    } = user;

    return (
        <div className="card w-full max-w-sm bg-base-200 shadow-xl border border-base-300 overflow-hidden">

            {/* Profile Image */}
            <figure className="relative text-5xl h-64 sm:h-72 bg-base-300">

                <ProfileAvatar user={user} />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>

                {/* Name and Age */}
                <div className="absolute bottom-4 inset-x-5 wrap-anywhere text-white">

                    <h2 className="text-2xl font-bold">
                        {firstName} {lastName}
                        {age ? `, ${age}` : ""}
                    </h2>

                    {gender && (
                        <p className="text-sm capitalize text-white/70">
                            {gender}
                        </p>
                    )}

                </div>

            </figure>

            {/* Card Content */}
            <div className="card-body p-5 gap-4">

                {/* About */}
                <div>
                    <h3 className="font-semibold mb-2">
                        About
                    </h3>

                    <p className="text-sm text-base-content/70 wrap-break-word">
                        {about || "This developer hasn't added a bio yet."}
                    </p>
                </div>

                {/* Skills */}
                <div>
                    <h3 className="font-semibold mb-3">
                        Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">

                        {skills?.length > 0 ? (
                            skills.map((skill, index) => (
                                <span
                                    key={`${skill}-${index}`}
                                    className="badge badge-primary badge-outline max-w-full h-auto break-all py-1"
                                >
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-base-content/50">
                                No skills added yet.
                            </p>
                        )}

                    </div>
                </div>

                {!preview && <>
                <div className="divider my-0"></div>

                {/* Action Buttons */}
                <div className="card-actions grid grid-cols-2 gap-3">

                    <button
                        disabled={loading}
                        onClick={() => onAction("rejected", _id)}
                        className="btn btn-error btn-outline transition-all duration-200 active:scale-95"
                    >
                        ✕ Ignore
                    </button>

                    <button
                        disabled={loading}
                        onClick={() => onAction("interested", _id)}
                        className="btn btn-primary transition-all duration-200 active:scale-95"
                    >
                        {loading ? (
                            <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                            "♡ Interested"
                        )}
                    </button>

                </div></>}

            </div>

        </div>
    );
};

export default UserCard;
