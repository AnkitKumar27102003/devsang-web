// Match validator.isStrongPassword defaults, including space as a symbol.
const symbols = "-#!$@£%^&*()_+|~=`{}[]:\";'<>?,./\\ ";

export function passwordChecks(password) {
    return [
        ["8+ characters", password.length >= 8],
        ["Uppercase letter", /[A-Z]/.test(password)],
        ["Lowercase letter", /[a-z]/.test(password)],
        ["Number", /[0-9]/.test(password)],
        ["Special character", Array.from(password).some(char => symbols.includes(char))]
    ];
}

export function signupPayload({ firstName, lastName, emailId, password }) {
    return {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        emailId: emailId.trim().toLowerCase(),
        password
    };
}

export function validateSignup(form) {
    const { firstName, lastName, emailId, password } = signupPayload(form);
    const errors = {};
    if (!firstName) errors.firstName = "Enter your first name.";
    else if (firstName.length < 4 || firstName.length > 50) errors.firstName = "Use 4 to 50 characters.";
    if (!lastName) errors.lastName = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(emailId) || emailId.includes("..") || /^\.|\.@/.test(emailId)) {
        errors.emailId = "Enter a valid email address.";
    }
    if (!passwordChecks(password).every(([, met]) => met)) errors.password = "Meet all five password requirements.";
    if (!form.confirmPassword) errors.confirmPassword = "Confirm your password.";
    else if (password !== form.confirmPassword) errors.confirmPassword = "Passwords do not match.";
    return errors;
}

export function signupError(error) {
    if (!error.response) return "Cannot reach Devsang. Check your connection and try again.";
    const { status, data } = error.response;
    const message = typeof data === "string" ? data : data?.message || data?.error || "";
    if (status === 409 || data?.code === 11000 || /E11000|duplicate key|email.*(already|taken|exists)/i.test(message)) {
        return "An account with this email already exists. Try logging in.";
    }
    if (status >= 500) return "Registration is temporarily unavailable. Please try again later.";
    if (/email/i.test(message)) return "Enter a valid email address.";
    if (/password/i.test(message)) return "Choose a password that meets all the requirements.";
    if (/name/i.test(message)) return "Check your first and last name.";
    return "Could not create your account. Check your details and try again.";
}
