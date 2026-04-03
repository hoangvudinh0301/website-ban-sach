const form_register = document.forms['account'];
form_register.onsubmit = async (e) => {
    e.preventDefault();
    if (validateForm(form_register)) {
        await updateProfile();
    }
};

let userId = ""
async function loadProfile() {
    const token = localStorage.getItem("token");
    const res = await fetch("/users/myInfo", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    const data = await res.json();
    const user = data.result
    document.getElementById("first-name").value = user.firstName || "";
    document.getElementById("last-name").value = user.lastName || "";
    document.getElementById("phone").value = user.phone || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("gender").value = user.gender || "";
    document.getElementById("birth-day").value = user.birthDay || "";
    userId = user.id;
}

loadProfile();


async function updateProfile() {

    const body = {
        firstName: document.getElementById("first-name").value,
        lastName: document.getElementById("last-name").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
        dob: document.getElementById("birth-day").value
    }

    const res = await fetch(`/users/profile`, {
        method: "PUT",
        headers: {
            "Content-Type": "Application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(body)
    })
    console.log(body);
    console.log(res);
    alert("Cập nhật thành công");
}
