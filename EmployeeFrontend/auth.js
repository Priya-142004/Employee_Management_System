document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:3000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password })
  });

  const data = await res.json();

  if (!res.ok) {
    alert("Invalid login");
    return;
  }

  // store user session
  localStorage.setItem("user", JSON.stringify(data.user));

  // redirect by role
  if (data.user.role === "ADMIN") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "employee.html";
  }
});
