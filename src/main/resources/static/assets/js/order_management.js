let orders = [];
async function loadOrders() {
    const token = localStorage.getItem("token")
    const res = await fetch("/orders", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    console.log(res)
    const data = await res.json();
    orders = data.result;
    renderOrders("PENDING");
}   
loadOrders();
function renderOrders(status) {
    const orderList = document.querySelector(".order-list");
    orderList.innerHTML = "";
    if (orderList) {
        orderList.innerHTML += `
                    <div class="order-header">
                        <span>STT</span>
                        <span>Khách hàng</span>
                        <span>Trạng thái</span>
                        <span>Ngày đặt</span>
                        <span>Tổng số tiền</span>
                    </div>
        `
        let i = 1;
        const filtered = status === "all"
        ? orders
        : orders.filter(order => order.status === status);

        if (filtered.length === 0) {
            orderList.innerHTML = `<p>Không có đơn hàng</p>`;
            return;
        }
        filtered.forEach(order => {
            orderList.innerHTML += `
                <div class="order">
                    <span>${i++}</span>
                    <span>${order.receiverName}</span>
                    <select class="order-status" id="order-status" data-id="${order.id}">
                        <option value="PENDING" ${order.status === "PENDING" ? "selected" : ""}>Chờ xác nhận</option>
                        <option value="WAIT_SHIPMENT" ${order.status === "WAIT_SHIPMENT" ? "selected" : ""}>Chờ vận chuyển</option>
                        <option value="SHIPPING" ${order.status === "SHIPPING" ? "selected" : ""}>Đang vận chuyển</option>
                        <option value="COMPLETED" ${order.status === "COMPLETED" ? "selected" : ""}>Đã hoàn thành</option>
                        <option value="CANCELLED" ${order.status === "CANCELLED" ? "selected" : ""}>Đã hủy</option>
                    </select>
                    <span>${new Date(order.createdAt).toLocaleDateString("vi-VN")}</span>
                    <span>${order.total.toLocaleString("vi-VN")}đ</span>
                    <a href="admin-order-detail.html?id=${order.id}">Xem chi tiết</a>
                </div>
            `
        })
    }
}
document.addEventListener("change", async function(e) {
    if (e.target.classList.contains("order-status")) {
        const orderId = e.target.dataset.id;
        const newStatus = e.target.value;

        const token = localStorage.getItem("token");
        const activeTab = document.querySelector(".tab.active");
        const currentStatus = activeTab ? activeTab.dataset.status : "all";
        const res = await fetch(`/orders/${orderId}/status`, {
            method: "PUT",
            headers: {
                "Authorization": "Bearer " + token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "orderStatus": newStatus
            })
        })
        console.log(currentStatus);
        console.log(res);
        if (res.ok) {
            alert("Cập nhật trạng thái thành công");
            await loadOrders();
            renderOrders(currentStatus);
        }
        else {
            const err = await res.json();
            alert(err.message);
            renderOrders(currentStatus);
        }
    }
});
const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelector(".tab.active").classList.remove("active");

        tab.classList.add("active");

        const status = tab.dataset.status;
        renderOrders(status);
    })
})


async function togglePayStatus(orderId) {
    const token = localStorage.getItem("token")
    const res = await fetch(`/orders/${orderId}/paid`, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    if (res.ok) {
        alert("Đã thay đổi trạng thái");
        await loadOrders();
    }
}