const API_BASE = "http://localhost:3000/api/users";

/* =========================
   SESSION HELPERS
========================= */
function getSession() {
    return {
        role: localStorage.getItem("role"),
        userId: localStorage.getItem("userId"),
        userName: localStorage.getItem("userName")
    };
}

function clearSession() {
    localStorage.clear();
}

/* =========================
   HEADER BUILDER
========================= */
function buildHeaders(extra = {}) {
    const session = getSession();

    const headers = {
        "Content-Type": "application/json",
        ...extra
    };

    if (session.role) headers["role"] = session.role;
    if (session.userId) headers["userid"] = session.userId;

    return headers;
}

/* =========================
   AUTH APIs
========================= */
async function loginAPI(name, password) {
    const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: buildHeaders(),
        body: JSON.stringify({ name, password })
    });

    if (!res.ok) throw new Error("Invalid credentials");
    return res.json();
}

async function registerAPI(user) {
    const res = await fetch(`${API_BASE}/add`, {
        method: "POST",
        headers: buildHeaders(),
        body: JSON.stringify(user)
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg);
    }

    return res.text();
}

/* =========================
   ADMIN APIs
========================= */
async function getAllUsersAPI() {
    const res = await fetch(`${API_BASE}/users`, {
        method: "GET",
        headers: buildHeaders()
    });

    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
}

async function getUserByIdAPI(id) {
    const res = await fetch(`${API_BASE}/users/${id}`, {
        method: "GET",
        headers: buildHeaders()
    });

    if (!res.ok) throw new Error("User not found");
    return res.json();
}

async function getUsersByCityAPI(city) {
    const res = await fetch(`${API_BASE}/users/city/${city}`, {
        method: "GET",
        headers: buildHeaders()
    });

    if (!res.ok) throw new Error("No users found");
    return res.json();
}

async function deleteUserAPI(id) {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
        headers: buildHeaders()
    });

    if (!res.ok) throw new Error("Delete failed");
    return res.text();
}

async function updateUserAPI(id, user) {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: buildHeaders(),
        body: JSON.stringify(user)
    });

    if (!res.ok) throw new Error("Update failed");
    return res.text();
}

/* =========================
   EMPLOYEE APIs
========================= */
async function getMyDataAPI() {
    const { userId } = getSession();

    const res = await fetch(`${API_BASE}/users/${userId}`, {
        method: "GET",
        headers: buildHeaders()
    });

    if (!res.ok) throw new Error("Failed to load profile");
    return res.json();
}

async function changePasswordAPI(password) {
    const { userId } = getSession();

    const res = await fetch(`${API_BASE}/change-password/${userId}`, {
        method: "PUT",
        headers: buildHeaders(),
        body: JSON.stringify({ password })
    });

    if (!res.ok) throw new Error("Password update failed");
    return res.text();
}

/* =========================
   EXPORTS (GLOBAL)
========================= */
/* Login / Register */
window.loginAPI = loginAPI;
window.registerAPI = registerAPI;

/* Admin */
window.getAllUsersAPI = getAllUsersAPI;
window.getUserByIdAPI = getUserByIdAPI;
window.getUsersByCityAPI = getUsersByCityAPI;
window.deleteUserAPI = deleteUserAPI;
window.updateUserAPI = updateUserAPI;

/* Employee */
window.getMyDataAPI = getMyDataAPI;
window.changePasswordAPI = changePasswordAPI;

/* Session */
window.getSession = getSession;
window.clearSession = clearSession;
