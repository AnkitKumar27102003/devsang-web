export function readUser(body) {
    const user = body?.data?.user ?? body?.user ?? body?.data ?? body;
    if (!user?._id) return null;
    const { _id, firstName, lastName, emailId, createdAt, updatedAt, photoUrl, age, gender, about, skills } = user;
    return { _id, firstName, lastName, emailId, createdAt, updatedAt, photoUrl, age, gender, about, skills };
}

function responseMessage(body) {
    const message = typeof body === "string" ? body : body?.message ?? body?.error;
    return typeof message === "string" ? message.trim() : "";
}

export function isSessionError(error) {
    const { status, data } = error.response ?? {};
    return status === 401 || (status === 400 &&
        /token id is not valid|invalid token|jwt expired|token expired/i.test(responseMessage(data)));
}

export function apiError(error, fallback) {
    if (!error.response) {
        return error.request ? "Cannot reach the API. Check the server, network and CORS settings." : fallback;
    }
    const { status, data } = error.response;
    const message = responseMessage(data);
    return `HTTP ${status} — ${message && message.length <= 200 && !message.includes("<") ? message : fallback}`;
}
