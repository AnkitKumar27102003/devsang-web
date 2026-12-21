import { useState } from "react";
import { defaultPhoto, validPhoto } from "../utils/profileUtils";

export default function ProfileAvatar({ user }) {
    const [failed, setFailed] = useState(null);
    const src = user.photoUrl?.trim();
    if (!validPhoto(src) || src === defaultPhoto || failed === src) {
        return (
            <span className="grid size-full place-items-center bg-linear-to-br from-primary/30 to-secondary/20 text-primary font-bold uppercase" aria-label="Default avatar">
                {user.firstName?.[0]}{user.lastName?.[0]}
            </span>
        );
    }
    return <img src={src} alt={user.firstName + "'s profile"} referrerPolicy="no-referrer"
        className="size-full object-cover" onError={() => setFailed(src)} />;
}
