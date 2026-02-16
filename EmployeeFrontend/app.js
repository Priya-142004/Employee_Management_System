const API_URL = "http://localhost:3000/api/users";

function addUser() {
    const user = {
        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        password: document.getElementById("password").value,
        gender: document.getElementById("gender").value,
        city: document.getElementById("city").value,
        dob: document.getElementById("dob").value,
        role: document.getElementById("role").value
    };

    fetch(API_URL + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    })
    .then(res => res.text())
    .then(data => alert(data));
}

function login() {
    const user = {
        name: document.getElementById("name").value,
        password: document.getElementById("password").value
    };

    fetch(API_URL + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    })
    .then(res => res.text())
    .then(data => alert(data));
}
