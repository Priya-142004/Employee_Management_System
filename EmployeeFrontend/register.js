async function registerUser() {

    const user = {
        id: document.getElementById("id").value.trim(),
        name: document.getElementById("name").value.trim(),
        password: document.getElementById("password").value.trim(),
        gender: document.getElementById("gender").value.trim(),
        city: document.getElementById("city").value.trim(),
        dob: document.getElementById("dob").value,
        role: document.getElementById("role").value
    };

    // Basic validation
    for (let key in user) {
        if (!user[key]) {
            alert(`Missing field: ${key}`);
            return;
        }
    }

    try {
        const res = await registerAPI(user);
        alert(res);
        window.location.href = "login.html";
    } catch (err) {
        alert(err.message);
    }
}
