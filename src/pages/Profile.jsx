import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import EditProfile from "../components/EditProfile";
import ProfileAvatar from "../components/ProfileAvatar";
import UserCard from "../components/Usercard";
import { addUser, removeUser } from "../features/userSlice";
import { BASE_URL } from "../utils/constants";
import { apiError, isSessionError, readUser } from "../utils/apiResponse";
import { changesFor, completeness, editable } from "../utils/profileUtils";

function Details({ user }) {
    const percent = completeness(user);
    const joined = Date.parse(user.createdAt);
    return (
        <>
            <div className="relative h-28 sm:h-36 bg-linear-to-r from-primary via-secondary/60 to-accent/40 overflow-hidden">
                <span aria-hidden="true" className="absolute -right-2 -bottom-6 text-9xl font-mono font-bold text-white/15">{"</>"}</span>
            </div>
            <div className="px-5 pb-7 sm:px-8 space-y-6 wrap-anywhere">
                <div className="relative -mt-14 size-28 rounded-full overflow-hidden ring-4 ring-base-200 bg-base-200 text-3xl">
                    <ProfileAvatar user={user} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                    <p className="capitalize text-base-content/70">{[user.age, user.gender].filter(Boolean).join(" · ")}</p>
                    {user.emailId && <p className="text-sm mt-3">{user.emailId} <span className="badge badge-sm badge-ghost">Private</span></p>}
                    {Number.isFinite(joined) && <p className="text-sm mt-1 text-base-content/60">Member since {new Date(joined).toLocaleDateString("en", { month: "long", year: "numeric" })}</p>}
                </div>
                <div>
                    <div className="flex justify-between text-sm font-medium">Profile completeness <span className="text-primary">{percent}%</span></div>
                    <progress aria-label="Profile completeness" className="progress progress-primary w-full" value={percent} max="100" />
                </div>
                <section className="border-t border-base-300 pt-5">
                    <h2 className="font-semibold text-lg mb-2">About me</h2>
                    <p className="whitespace-pre-wrap text-base-content/75">{user.about?.trim() || "Add a short bio to share what you’re working on."}</p>
                </section>
                <section>
                    <h2 className="font-semibold text-lg mb-3">Technical skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {user.skills?.length ? user.skills.map((skill, i) =>
                            <span key={i} className="badge badge-primary badge-soft h-auto py-1 max-w-full break-all">{skill}</span>
                        ) : <p className="text-base-content/75">Add the languages and tools you enjoy using.</p>}
                    </div>
                </section>
            </div>
        </>
    );
}

export default function Profile() {
    const user = useSelector(store => store.user);
    const dispatch = useDispatch();
    const [draft, setDraft] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);
    const request = useRef(null);
    useEffect(() => () => request.current?.abort(), []);

    if (!user) return <p role="alert">Profile unavailable. Please sign in again.</p>;
    const changes = draft ? changesFor(user, draft) : {};
    const preview = { firstName: user.firstName, lastName: user.lastName, ...(draft ?? editable(user)) };

    async function save() {
        if (request.current) return;
        const controller = new AbortController();
        request.current = controller;
        const config = { withCredentials: true, signal: controller.signal };
        setSaving(true);
        setError("");
        let accepted = false;
        try {
            const response = await axios.patch(BASE_URL + "/profile/edit", changes, config);
            accepted = true;
            let updated = readUser(response.data.data);
            if (!updated?.firstName || !updated.emailId || !updated.createdAt ||
                Object.keys(changes).some(key => updated[key] === undefined)) {
                const profile = await axios.get(BASE_URL + "/profile/view", config);
                updated = readUser(profile.data);
            }
            if (controller.signal.aborted) return;
            if (updated?._id !== user._id || !updated.firstName || !updated.emailId) {
                setError("Could not confirm the saved profile. Refresh to check your changes.");
                return;
            }
            dispatch({ ...addUser(updated), meta: { profileUpdate: true } });
            setDraft(null);
            setSaved(true);
        } catch (err) {
            if (controller.signal.aborted) return;
            if (isSessionError(err)) dispatch(removeUser());
            else if (accepted) setError("Profile saved, but the latest details could not be loaded. Refresh to retry.");
            else setError(apiError(err, "Unable to save your profile. Please try again."));
        } finally {
            request.current = null;
            setSaving(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl px-4 sm:px-8 py-8 sm:py-12">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold">My Profile<span className="text-primary">.</span></h1>
                    <p className="text-base-content/60 mt-2">Manage your developer identity.</p>
                </div>
                {!draft && <button className="btn btn-primary" onClick={() => {
                    setSaved(false);
                    setError("");
                    setDraft(editable(user));
                }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                        <path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4" />
                    </svg>
                    Edit Profile
                </button>}
            </header>
            {saved && <p role="status" className="alert alert-success alert-soft mb-5">Profile updated successfully.</p>}
            <div className="grid lg:grid-cols-[minmax(0,1fr)_24rem] gap-8 items-start">
                <div className="min-w-0 bg-base-200 border border-base-300 rounded-box shadow-lg overflow-hidden">
                    {draft ? <div className="p-5 sm:p-8">
                        <EditProfile user={user} draft={draft} setDraft={setDraft} saving={saving} error={error}
                            dirty={Object.keys(changes).length > 0} onSave={save} onCancel={() => setDraft(null)} />
                    </div> : <Details user={user} />}
                </div>
                <aside className="min-w-0 w-full max-w-sm mx-auto lg:sticky lg:top-6">
                    <h2 className="text-lg font-semibold mb-3">{draft ? "Live preview" : "Developer preview"}</h2>
                    <UserCard preview user={preview} />
                </aside>
            </div>
        </div>
    );
}
