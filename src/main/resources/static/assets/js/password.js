const form_register = document.forms['password'];
form_register.onsubmit = (e) => {
    e.preventDefault();
    if (validateForm(form_register)) {
        changePassword();
    }
};

async function changePassword() {

    const oldPassword = document.getElementById("old-password").value;
    const newPassword = document.getElementById("new-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    
    if (newPassword != confirmPassword) {
        alert("Mật khẩu xác nhận không đúng")
        return;
    }

    const token = localStorage.getItem("token");

    const body = {
        oldPassword: oldPassword,
        newPassword: newPassword
    }

    const res = await fetch("/users/password", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(body)
    });

    if (res.ok) {
        alert("Đổi mật khẩu thành công");
        location.reload();
    } else {
        alert("Mật khẩu cũ không đúng");
    }

}