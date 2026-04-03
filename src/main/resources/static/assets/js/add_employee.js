
async function addEmployee() {
    const token = localStorage.getItem("token");
    const firstName = document.getElementById("first-name").value;
    const lastName = document.getElementById("last-name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const employeeData = {
        email: email,
        password: password,
        firstName: firstName,
        lastName: lastName,
        phone: phone,
    }

    const res = await fetch("/users/staff", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employeeData)
    })

    if (res.ok) {
        loadStaff();
    } else {
        const err = res.json();
        alert(err.message);
    }
}

const add = document.getElementById("add-employee");

if (add) {
    add.onclick = (e) => {
        addEmployee();
        e.preventDefault();
        window.location.href = "employee_management.html";
    }
}