
const form_register = document.forms['register'];
form_register.onsubmit = (e) => {
    e.preventDefault();
    if (validateForm(form_register)) {
        register();
        alert("Đăng kí thành công")
        window.location.href = "/view/pages/login.html"
    }
};

async function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("pwd").value;

    const newUser = {
        email: email,
        password: password,
    }

    const res = await fetch("/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    })
}