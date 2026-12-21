import { passwordChecks } from "../utils/signupValidation";

export default function PasswordStrength({ password }) {
    const checks = passwordChecks(password);
    const score = checks.filter(([, met]) => met).length;
    const color = score === 5 ? "bg-success" : score >= 3 ? "bg-warning" : "bg-error";
    return (
        <div id="requirements" className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between font-medium" role="status">
                Password strength
                <span>{password ? ["Weak", "Weak", "Weak", "Fair", "Fair", "Strong"][score] : "0 of 5"}</span>
            </div>
            <div className="flex gap-1" aria-hidden="true">
                {checks.map(([label], index) => <span key={label}
                    className={`h-1 flex-1 rounded-full transition-colors ${index < score ? color : "bg-base-300"}`} />)}
            </div>
            <ul className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-1">
                {checks.map(([label, met]) => (
                    <li key={label} className={met ? "text-success" : "text-base-content/70"}>
                        {met ? "✓" : "○"} {label}
                    </li>
                ))}
            </ul>
        </div>
    );
}
