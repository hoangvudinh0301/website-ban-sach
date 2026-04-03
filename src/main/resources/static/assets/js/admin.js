function initSidebar() {
    const menuTitle = document.querySelector(".menu-title");
    if (!menuTitle) return;

    menuTitle.onclick = () => {
        const submenu = document.querySelector(".submenu");
        submenu.classList.toggle("active");
    };
}

const confirmYes = document.getElementById("confirm-yes");
const confirmNo = document.getElementById("confirm-no");
const modal = document.getElementById("confirm-modal");

let deleteIndex = null;

function openConfirm(index) {
    deleteIndex = index;
    modal.classList.add("active");
}
if (confirmNo) {
    confirmNo.onclick = () => {
        modal.classList.remove("active");
    }
}

function backHome() {
    window.location.href = "home.html";
}
async function loadDashboard() {
    const token = localStorage.getItem("token");

    const res = await fetch("/admin/dashboard", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    document.getElementById("new-orders").innerText = data.newOrders;
    document.getElementById("total-orders").innerText = data.totalOrders;
    document.getElementById("total-products").innerText = data.totalProducts;
    document.getElementById("total-customers").innerText = data.totalCustomers;
    document.getElementById("total-staff").innerText = data.totalStaffs;
    document.getElementById("total-users").innerText = data.totalUsers;
    document.getElementById("total-categories").innerText = data.totalCategories;
    document.getElementById("total-revenue").innerText =
        data.totalRevenue.toLocaleString("vi-VN") + "đ";
}

loadDashboard();
let chart;

async function loadRevenue(){
    const token = localStorage.getItem("token");

    const year = document.getElementById("yearInput").value;

    const response = await fetch(`/admin/revenue/${year}`,{
        headers:{
            "Authorization":"Bearer " + token
        }
    });

    const data = await response.json();

    const labels = [];
    const revenues = [];

    data.forEach(item=>{
        labels.push("Tháng " + item.month);
        revenues.push(item.revenue);
    });

    drawChart(labels, revenues);

}

function drawChart(labels, data){

    const ctx = document.getElementById("revenueChart");

    if(chart){
        chart.destroy();
    }

    chart = new Chart(ctx,{
        type:"bar",
        data:{
            labels:labels,
            datasets:[{
                label:"Doanh thu",
                data:data
            }]
        },
        options:{
            responsive:true,
            plugins:{
                legend:{
                    display:true
                }
            }
        }
    });

}

loadRevenue();