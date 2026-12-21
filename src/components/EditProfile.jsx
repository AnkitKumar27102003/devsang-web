import { useEffect, useState } from "react";
import { skillError, validPhoto } from "../utils/profileUtils";

export default function EditProfile({ user, draft, setDraft, dirty, saving, error, onSave, onCancel }) {
    const [input, setInput] = useState("");
    const [warning, setWarning] = useState("");
    const ageError = draft.age !== "" && !(Number(draft.age) >= 18);
    const photoError = draft.photoUrl.trim() && !validPhoto(draft.photoUrl.trim());
    const pending = Boolean(input.trim());
    const disabled = !dirty || ageError || photoError || pending || saving;

    useEffect(() => {
        if (!dirty && !pending) return;
        function warn(event) {
            event.preventDefault();
            event.returnValue = true;
        }
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [dirty, pending]);

    function change(key, value) {
        setDraft({ ...draft, [key]: value });
    }

    function addSkill() {
        const message = skillError(draft.skills, input);
        setWarning(message);
        if (message) return;
        change("skills", [...draft.skills, input.trim()]);
        setInput("");
    }

    return (
        <form onSubmit={event => {
            event.preventDefault();
            if (!disabled) onSave();
        }}>
            <fieldset disabled={saving} className="min-w-0 space-y-5 text-sm">
                <legend className="text-xl font-bold mb-5">Edit profile</legend>
                <div className="grid sm:grid-cols-2 gap-4">
                    <label>First name<input className="input w-full mt-2 opacity-70" value={user.firstName ?? ""} readOnly /></label>
                    <label>Last name<input className="input w-full mt-2 opacity-70" value={user.lastName ?? ""} readOnly /></label>
                    <label className="sm:col-span-2">Email · Private<input className="input w-full mt-2 opacity-70" value={user.emailId ?? ""} readOnly /></label>
                    <label>Age
                        <input className="input w-full mt-2" type="number" min="18" step="any" value={draft.age}
                            onChange={e => change("age", e.target.value)} />
                        {ageError && <span role="alert" className="text-error">Age must be at least 18.</span>}
                    </label>
                    <label>Gender
                        <select className="select w-full mt-2" value={draft.gender} onChange={e => change("gender", e.target.value)}>
                            <option disabled value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="others">Others</option>
                        </select>
                    </label>
                </div>
                <label className="block">Profile photo URL
                    <input type="url" className="input w-full mt-2" placeholder="https://" value={draft.photoUrl}
                        onChange={e => change("photoUrl", e.target.value)} />
                    {photoError && <span role="alert" className="text-error">Enter an HTTP or HTTPS image URL.</span>}
                </label>
                <label className="block">About me
                    <textarea rows={4} className="textarea w-full mt-2" placeholder="What are you building or learning?"
                        value={draft.about} onChange={e => change("about", e.target.value)} />
                    <span className="block text-right text-xs opacity-70">{draft.about.length} characters</span>
                </label>
                <div>
                    <label htmlFor="skill">Technical skills</label>
                    <div className="flex gap-2 mt-2">
                        <input id="skill" className="input flex-1 min-w-0" placeholder="Type a skill and press Enter" value={input}
                            onChange={e => { setInput(e.target.value); setWarning(""); }}
                            onKeyDown={e => {
                                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                                    e.preventDefault();
                                    addSkill();
                                }
                            }} />
                        <button type="button" className="btn btn-soft btn-primary" onClick={addSkill}>Add</button>
                    </div>
                    {warning && <p role="alert" className="text-error">{warning}</p>}
                    {pending && !warning && <p className="mt-1 opacity-70">Add or clear this skill before saving.</p>}
                    <div className="flex flex-wrap gap-2 mt-3">
                        {draft.skills.map((skill, index) => (
                            <button key={index} type="button" aria-label={"Remove " + skill}
                                className="btn btn-sm btn-soft btn-primary rounded-full h-auto min-h-10 max-w-full break-all"
                                onClick={() => {
                                    change("skills", draft.skills.filter((_, i) => i !== index));
                                    setWarning("");
                                }}>{skill} ×</button>
                        ))}
                    </div>
                </div>
                {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-base-300 pt-5">
                    <button className="btn btn-ghost" type="button" onClick={onCancel}>Cancel</button>
                    <button className="btn btn-primary" disabled={Boolean(disabled)}>
                        {saving && <span className="loading loading-spinner loading-sm" />} Save Changes
                    </button>
                </div>
            </fieldset>
        </form>
    );
}
