localStorage.removeItem("token")
const form_register = document.forms['login'];
form_register.onsubmit = (e) => {
    e.preventDefault();
    if (validateForm(form_register)) {
      login();
    }
};

async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("pwd").value;

    const response = await fetch("http://localhost:8080/auth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    console.log("status:", response.status);

    const data = await response.json();

    console.log(data);

    if (!data.result) {
        alert("Login failed");
        return;
    }

    const token = data.result.token;

    localStorage.setItem("token", token);

    const payload = JSON.parse(atob(token.split('.')[1]));
    const role = payload.scope;

    localStorage.setItem("role", role);
    if (role === "ADMIN" || role === "STAFF") {
        window.location.href = "/view/pages/admin.html";
    } else {
        window.location.href = "/view/pages/home.html";
    }
}