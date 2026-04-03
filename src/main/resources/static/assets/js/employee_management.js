let staff = [];
async function loadStaff() {
    const token = localStorage.getItem("token");
    const res = await fetch("/users/staff", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })

    const data = await res.json();
    staff = data.result;
    renderEmployee();
}
loadStaff();

function renderEmployee() {
    const employeeList = document.querySelector(".employee-list");
    employeeList.innerHTML = "";
    
    employeeList.innerHTML += `
        <div class="employee-header">
            <span>STT</span>
            <span>Tên</span>
            <span>SĐT</span>
            <span>Email</span>
            <span></span>
            <span></span>
        </div>
    `
    let i = 1;
    staff.forEach(s => {
        employeeList.innerHTML += `
            <div class="employee">
                <span>${i++}</span>
                <span>${s.lastName || "Chưa cập nhật"}</span>
                <span>${s.phone || "Chưa cập nhật"}</span>
                <span>${s.email}</span>
                <button class="btn-remove" data-id="${s.id}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `
    })
    attachDeleteEvent();
}


const addEmployeeBtn = document.querySelector(".btn-add-employee");

if (addEmployeeBtn) {
    addEmployeeBtn.onclick = () => {
        window.location.href = "add_employee.html";
    }
}
function attachDeleteEvent() {

    const removeBtns = document.querySelectorAll(".btn-remove");
    const token = localStorage.getItem("token");
    removeBtns.forEach(btn => {
        btn.onclick = () => {

            const id = btn.dataset.id;
            openConfirm(id);
            confirmYes.onclick = async () => {
                await fetch(`/users/${id}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                });

                modal.classList.remove("active");
                loadStaff();
            }
        }
    });
}

// const removeBtn = document.querySelectorAll(".btn-remove")

// if (removeBtn) {
//     removeBtn.forEach((btn, index) => {
//         btn.onclick = () => {
//             const id = Number(btn.dataset.id);
//             openConfirm(id);
//             confirmYes.onclick = () => {
//                 deleteEmployee(id);
//                 window.location.href = "employee_management.html";
//             };
//         }
//     })
// }


// function deleteEmployee(id) {
//     let users = JSON.parse(localStorage.getItem("users")) || []; 
//     users = users.filter(user => user.id !== id);
//     localStorage.setItem("users", JSON.stringify(users));
//     renderEmployee();
//     modal.classList.remove("active");
//     alert("Đã xóa nhân viên");
// }
// console.log(users);