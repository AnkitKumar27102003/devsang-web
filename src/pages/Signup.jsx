import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router";
import axios from "axios";
import PasswordStrength from "../components/PasswordStrength";
import { BASE_URL } from "../utils/constants";
import { signupError, signupPayload, validateSignup } from "../utils/signupValidation";

function Field({ name, label, autoComplete, value, error, onChange, onBlur }) {
    const [visible, setVisible] = useState(false);
    const secret = autoComplete === "new-password";
    const type = secret && !visible ? "password" : name === "emailId" ? "email" : "text";
    const descriptions = [error && name + "-error", name === "password" && "requirements"].filter(Boolean);
    return (
        <div className="min-w-0">
            <label htmlFor={name} className="block mb-2 text-sm font-medium">{label}</label>
            <div className="relative">
                <input id={name} name={name} type={type} required autoComplete={autoComplete}
                    value={value} onChange={onChange} onBlur={onBlur}
                    aria-invalid={Boolean(error)} aria-describedby={descriptions.join(" ") || undefined}
                    className={`input w-full h-11 transition-colors focus:input-primary ${secret ? "pr-16" : ""} ${error ? "input-error" : ""}`} />
                {secret && <button type="button" onClick={() => setVisible(!visible)}
                    aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
                    className="absolute inset-y-0 right-0 z-10 px-3 text-xs font-semibold text-primary cursor-pointer">
                    {visible ? "Hide" : "Show"}
                </button>}
            </div>
            {error && <p id={name + "-error"} role="alert" className="text-error text-xs mt-1">{error}</p>}
        </div>
    );
}

export default function Signup() {
    const user = useSelector(store => store.user);
    const navigate = useNavigate();
    const [form, setForm] = useState({ firstName: "", lastName: "", emailId: "", password: "", confirmPassword: "" });
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const request = useRef(null);
    useEffect(() => () => request.current?.abort(), []);
    const errors = validateSignup(form);

    if (user) return <Navigate to="/feed" replace />;

    function field(name, label, autoComplete) {
        const showError = submitted || touched[name] || (name === "confirmPassword" && form[name]);
        return <Field name={name} label={label} autoComplete={autoComplete} value={form[name]}
            error={showError ? errors[name] : undefined}
            onBlur={() => setTouched(previous => ({ ...previous, [name]: true }))}
            onChange={event => {
                setForm({ ...form, [name]: event.target.value });
                setError("");
            }} />;
    }

    async function register(event) {
        event.preventDefault();
        if (request.current) return;
        setSubmitted(true);
        const invalid = Object.keys(errors)[0];
        if (invalid) {
            event.currentTarget.elements.namedItem(invalid).focus();
            return;
        }
        const controller = new AbortController();
        request.current = controller;
        setLoading(true);
        setError("");
        try {
            await axios.post(BASE_URL + "/signup", signupPayload(form), {
                withCredentials: true, signal: controller.signal
            });
            if (!controller.signal.aborted) navigate("/login", { replace: true, state: { registered: true } });
        } catch (err) {
            if (!controller.signal.aborted) setError(signupError(err));
        } finally {
            request.current = null;
            setLoading(false);
        }
    }

    return (
        <div className="flex justify-center px-4 py-8 sm:py-12">
            <div className="card w-full max-w-lg min-w-0 bg-base-200 shadow-xl border border-base-300">
                <div className="card-body p-5 sm:p-8 gap-5">
                    <header className="text-center">
                        <div className="mx-auto mb-4 w-fit bg-primary/10 text-primary rounded-2xl p-4 text-3xl font-bold">{"</>"}</div>
                        <h1 className="text-3xl font-bold">Join Devsang<span className="text-primary">.</span></h1>
                        <p className="mt-2 text-sm text-base-content/70">Your next great collaboration starts here.</p>
                    </header>
                    <form noValidate onSubmit={register} aria-busy={loading}>
                        <fieldset disabled={loading} className="min-w-0 space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {field("firstName", "First name", "given-name")}
                                {field("lastName", "Last name", "family-name")}
                            </div>
                            {field("emailId", "Email address", "email")}
                            <div>
                                {field("password", "Password", "new-password")}
                                <PasswordStrength password={form.password} />
                            </div>
                            {field("confirmPassword", "Confirm password", "new-password")}
                            {error && <div role="alert" className="alert alert-error alert-soft">{error}</div>}
                            <button type="submit" disabled={loading} className="btn btn-primary w-full min-h-11 hover:shadow-lg">
                                {loading ? <><span className="loading loading-spinner loading-sm" />Creating account...</> : "Create Account →"}
                            </button>
                        </fieldset>
                    </form>
                    <p className="border-t border-base-300 pt-5 text-center text-sm text-base-content/70">
                        Already have an account? <Link to="/login" className="link link-primary link-hover font-semibold">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
