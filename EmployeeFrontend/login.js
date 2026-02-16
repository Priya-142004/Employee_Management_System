const API_URL = "http://localhost:3000/api/users/login";

function login() {

    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value.trim();

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Invalid Credentials");
        }
        return res.json();
    })
    .then(data => {

        // Store user info
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userName", data.user.name);

        // Redirect based on role
        if (data.user.role === "ADMIN") {
            window.location.href = "adminDashboard.html";
        } else {
            window.location.href = "employeeDashboard.html";
        }

    })
    .catch(err => alert(err.message));
}
