const BASE_URL = "http://localhost:3000/api";

/* =========================
   AUTH GUARD
========================= */
const role = localStorage.getItem("role");
const userId = localStorage.getItem("userId");

if (!role || !userId) {
    alert("Session expired. Please login again.");
    window.location.href = "login.html";
}

if (role !== "EMPLOYEE") {
    alert("Unauthorized access");
    window.location.href = "login.html";
}

/* =========================
   VIEW MY DATA
========================= */
function viewMyData() {

    fetch(`${BASE_URL}/users/${userId}`, {
        method: "GET",
        headers: {
            "role": role,
            "userid": userId
        }
    })
    .then(res => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
    })
    .then(data => {

        if (!data || data.length === 0) {
            document.getElementById("result").innerHTML = "<p>No data found</p>";
            return;
        }

        const user = data[0];

        document.getElementById("result").innerHTML = `
            <h3>My Profile</h3>
            <p><b>ID:</b> ${user.id}</p>
            <p><b>Name:</b> ${user.name}</p>
            <p><b>Gender:</b> ${user.gender}</p>
            <p><b>City:</b> ${user.city}</p>
            <p><b>DOB:</b> ${user.dob}</p>
            <p><b>Role:</b> ${user.role}</p>
        `;
    })
    .catch(err => {
        console.error(err);
        alert("Error loading profile");
    });
}

/* =========================
   CHANGE PASSWORD UI
========================= */
function showChangePassword() {
    document.getElementById("result").innerHTML = `
        <h3>Change Password</h3>
        <input type="password" id="newPassword" placeholder="New Password" />
        <br><br>
        <button onclick="changePassword()">Update Password</button>
    `;
}

/* =========================
   CHANGE PASSWORD API
========================= */
function changePassword() {

    const password = document.getElementById("newPassword").value.trim();

    if (!password) {
        alert("Password cannot be empty");
        return;
    }

    fetch(`${BASE_URL}/change-password/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "role": role,
            "userid": userId
        },
        body: JSON.stringify({ password })
    })
    .then(res => {
        if (!res.ok) throw new Error("Password update failed");
        return res.text();
    })
    .then(data => {
        alert(data);
        document.getElementById("result").innerHTML = "<p>Password updated successfully </p>";
    })
    .catch(err => {
        console.error(err);
        alert("Error updating password");
    });
}

/* =========================
   LOGOUT
========================= */
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}



// const BASE_URL = "http://localhost:3000/api/users";

// function viewMyData() {

//     const id = localStorage.getItem("userId");

//     fetch(BASE_URL + "/users/" + id, {
//     headers: {
//         "role": localStorage.getItem("role"),
//         "userid": localStorage.getItem("userId")
//     }
// })

//     .then(res => res.json())
//     .then(data => {
//         document.getElementById("result").innerText =
//             JSON.stringify(data, null, 2);
//     });
// }

// function changePassword() {

//     const id = localStorage.getItem("userId");
//     const password = document.getElementById("newPassword").value;

//     fetch(BASE_URL + "/change-password/" + id, {
//         method: "PUT",
//         headers: {
//             "Content-Type": "application/json",
//             "role": localStorage.getItem("role")
//         },
//         body: JSON.stringify({ password })
//     })
//     .then(res => res.text())
//     .then(data => alert(data));
// }

// function logout() {
//     localStorage.clear();
//     window.location.href = "login.html";
// }
