export const defaultPhoto = "https://geographyandyou.com/images/user-profile.png";

export function validPhoto(value) {
    try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
    } catch {
        return false;
    }
}

export function completeness(user) {
    const fields = [
        user.firstName?.trim(), user.lastName?.trim(), Number(user.age) >= 18,
        user.gender, validPhoto(user.photoUrl) && user.photoUrl !== defaultPhoto,
        user.about?.trim(), user.skills?.some(skill => skill.trim())
    ];
    return Math.round(fields.filter(Boolean).length * 100 / fields.length);
}

export function editable(user) {
    return {
        age: String(user.age ?? ""),
        gender: user.gender ?? "",
        photoUrl: user.photoUrl ?? "",
        about: user.about ?? "",
        skills: [...(user.skills ?? [])]
    };
}

export function changesFor(user, draft) {
    const original = editable(user);
    const changes = {};
    for (const key of Object.keys(original)) {
        const value = draft[key];
        if (JSON.stringify(value) === JSON.stringify(original[key])) continue;
        if (key === "age") changes.age = value === "" ? null : Number(value);
        else if (key === "photoUrl") changes.photoUrl = value.trim() || defaultPhoto;
        else changes[key] = value;
    }
    return changes;
}

export function skillError(skills, input) {
    const skill = input.trim().toLowerCase();
    if (!skill) return "Enter a skill.";
    if (skills.some(item => item.trim().toLowerCase() === skill)) return "Skill already added.";
    return "";
}
