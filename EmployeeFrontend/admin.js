const BASE_URL = "http://localhost:3000/api/users";

/* =========================
   AUTH + ROLE GUARD
========================= */
const role = localStorage.getItem("role");
const userId = localStorage.getItem("userId");

if (!role || !userId) {
    alert("Session expired. Please login again.");
    window.location.href = "login.html";
}

if (role !== "ADMIN") {
    alert("Unauthorized access");
    window.location.href = "login.html";
}

/* =========================
   VIEW ALL USERS
========================= */
function viewAll() {
    fetch(`${BASE_URL}/users`, {
        method: "GET",
        headers: {
            "role": role,
            "userid": userId
        }
    })
    .then(res => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
    })
    .then(data => {
        renderTable(data);
    })
    .catch(err => {
        console.error(err);
        showError("Error loading users");
    });
}

/* =========================
   VIEW USER BY ID
========================= */
function viewById() {
    const id = document.getElementById("searchId").value.trim();

    if (!id) {
        alert("Enter ID");
        return;
    }

    fetch(`${BASE_URL}/users/${id}`, {
        method: "GET",
        headers: {
            "role": role,
            "userid": userId
        }
    })
    .then(res => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
    })
    .then(data => {
        renderTable(data);
    })
    .catch(err => {
        console.error(err);
        showError("User not found");
    });
}

/* =========================
   VIEW USERS BY CITY
========================= */
function viewByCity() {
    const city = document.getElementById("searchCity").value.trim();

    if (!city) {
        alert("Enter city");
        return;
    }

    fetch(`${BASE_URL}/users/city/${city}`, {
        method: "GET",
        headers: {
            "role": role,
            "userid": userId
        }
    })
    .then(res => {
        if (!res.ok) throw new Error("No users found");
        return res.json();
    })
    .then(data => {
        renderTable(data);
    })
    .catch(err => {
        console.error(err);
        showError("No users found");
    });
}

/* =========================
   DELETE USER
========================= */
function deleteUser() {
    const id = document.getElementById("deleteId").value.trim();

    if (!id) {
        alert("Enter ID to delete");
        return;
    }

    if (!confirm("Are you sure you want to delete this user?")) return;

    fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: {
            "role": role,
            "userid": userId
        }
    })
    .then(res => {
        if (!res.ok) throw new Error("Delete failed");
        return res.text();
    })
    .then(data => {
        alert(data);
        viewAll(); // refresh list
    })
    .catch(err => {
        console.error(err);
        showError("Delete failed");
    });
}

/* =========================
   UPDATE USER (ADMIN)
========================= */
function showUpdateForm() {
    const id = document.getElementById("updateId").value.trim();

    if (!id) {
        alert("Enter ID to update");
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>Update User</h3>
        <input id="u_name" placeholder="Name"><br><br>
        <input id="u_password" placeholder="Password"><br><br>
        <input id="u_gender" placeholder="Gender"><br><br>
        <input id="u_city" placeholder="City"><br><br>
        <input id="u_dob" type="date"><br><br>
        <select id="u_role">
            <option value="EMPLOYEE">EMPLOYEE</option>
            <option value="ADMIN">ADMIN</option>
        </select><br><br>
        <button onclick="updateUser('${id}')">Update</button>
    `;
}

function updateUser(id) {

    const user = {
        name: document.getElementById("u_name").value,
        password: document.getElementById("u_password").value,
        gender: document.getElementById("u_gender").value,
        city: document.getElementById("u_city").value,
        dob: document.getElementById("u_dob").value,
        role: document.getElementById("u_role").value
    };

    fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "role": role,
            "userid": userId
        },
        body: JSON.stringify(user)
    })
    .then(res => {
        if (!res.ok) throw new Error("Update failed");
        return res.text();
    })
    .then(data => {
        alert(data);
        viewAll();
    })
    .catch(err => {
        console.error(err);
        showError("Update failed");
    });
}

/* =========================
   UI HELPERS
========================= */
function renderTable(data) {

    if (!data || data.length === 0) {
        showError("No records found");
        return;
    }

    let html = `
        <table border="1" cellpadding="8" cellspacing="0" width="100%">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>City</th>
                <th>DOB</th>
                <th>Role</th>
            </tr>
    `;

    data.forEach(u => {
        html += `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.gender}</td>
                <td>${u.city}</td>
                <td>${u.dob}</td>
                <td>${u.role}</td>
            </tr>
        `;
    });

    html += `</table>`;

    document.getElementById("result").innerHTML = html;
}

function showError(msg) {
    document.getElementById("result").innerHTML = `
        <p style="color:red;text-align:center;">${msg}</p>
    `;
}

/* =========================
   LOGOUT
========================= */
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}




// const BASE_URL = "http://localhost:3000/api/users";

// function viewAll() {
//     fetch(BASE_URL + "/users", {
//         headers: {
//             "role": localStorage.getItem("role"),
//             "userid": localStorage.getItem("userId")
//         }
//     })
//     .then(res => res.json())
//     .then(data => {
//         document.getElementById("result").innerText =
//             JSON.stringify(data, null, 2);
//     });
// }

// function viewById() {
//     const id = document.getElementById("searchId").value;

//     fetch(BASE_URL + "/users/" + id, {
//         headers: {
//             "role": localStorage.getItem("role"),
//             "userid": localStorage.getItem("userId")
//         }
//     })
//     .then(res => res.json())
//     .then(data => {
//         document.getElementById("result").innerText =
//             JSON.stringify(data, null, 2);
//     });
// }

// function viewByCity() {
//     const city = document.getElementById("searchCity").value;

//     fetch(BASE_URL + "/users/city/" + city, {
//         headers: {
//             "role": localStorage.getItem("role"),
//             "userid": localStorage.getItem("userId")
//         }
//     })
//     .then(res => res.json())
//     .then(data => {
//         document.getElementById("result").innerText =
//             JSON.stringify(data, null, 2);
//     });
// }

// function logout() {
//     localStorage.clear();
//     window.location.href = "login.html";
// }
