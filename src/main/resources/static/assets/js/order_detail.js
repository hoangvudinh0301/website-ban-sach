const params = new URLSearchParams(window.location.search);
const id = params.get("id");
let order = null;
async function loadOrder() {
    const token = localStorage.getItem("token");
    const res = await fetch(`/orders/${id}`, {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    const data = await res.json();
    order = data.result;
    renderOrder()
}
loadOrder();

function renderOrder() {
    const itemList = document.querySelector(".item-list");

    let i = 1;
    let orderStatus = "";
        if(order.status === "PENDING") {
          orderStatus = "Chờ xác nhận";
        } else if(order.status === "WAIT_SHIPMENT") {
          orderStatus = "Chờ vận chuyển";
        } else if(order.status === "SHIPPING") {
          orderStatus = "Đang vận chuyển";
        } else if(order.status === "COMPLETED") {
          orderStatus = "Đã hoàn thành";
        } else {
          orderStatus = "Đã hủy";
        }
    const userOrderStatus = document.querySelector(".order-status")
    if (userOrderStatus) {
        userOrderStatus.innerHTML += `
            <span>${orderStatus}</span>
        `
    }
    const adminOrderStatus = document.querySelector(".admin-order-status")
    if (adminOrderStatus) {
        adminOrderStatus.innerHTML += `
            <select class="order-status" id="order-status" data-id="${order.id}">
                        <option value="PENDING" ${order.status === "PENDING" ? "selected" : ""}>Chờ xác nhận</option>
                        <option value="WAIT_SHIPMENT" ${order.status === "WAIT_SHIPMENT" ? "selected" : ""}>Chờ vận chuyển</option>
                        <option value="SHIPPING" ${order.status === "SHIPPING" ? "selected" : ""}>Đang vận chuyển</option>
                        <option value="COMPLETED" ${order.status === "COMPLETED" ? "selected" : ""}>Đã hoàn thành</option>
                        <option value="CANCELLED" ${order.status === "CANCELLED" ? "selected" : ""}>Đã hủy</option>
            </select>
        `
    }
    if (order.payMethod === "bank") {
        document.querySelector(".payment-method").innerHTML += `
        <span>Thanh toán chuyển khoản</span><br>
        <span>Nội dung: ${order.id}</span>`
    } else {
        document.querySelector(".payment-method").innerHTML += `
        <span>Thanh toán khi nhận hàng</span>`
    }

    document.querySelector(".order-address").innerHTML += `
        <span>${order.receiverName}, ${order.phone}, ${order.specificAddress}, 
        ${order.ward}, ${order.district}, ${order.province}</span>`
    document.querySelector(".customer-note article").innerText = order.note;
    order.orderItems.forEach(item => {
        itemList.innerHTML += `
                        <div class="item"> 
                            <span>${i++}</span>
                            <div class="book-img">
                                <img src="${item.bookImage?? '/assets/img/not_found.jpg'}">
                                <p class="book-title">${item.bookName}</p> 
                            </div>
                            <div>
                                <span class="price-new">${item.price}</span>
                            </div>
                            <div>
                                <span>x${item.quantity}</span>
                            </div>
                        </div>
        `
    });
    document.querySelector(".order-bill").innerHTML += `
                    <div class="bill-line">
                        <label for="">Thành tiền:</label>
                        <span>${order.total.toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div class="bill-line">
                        <label for="">Phí vận chuyển:</label>
                        <span>${(order.shippingFee).toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div class="bill-line">
                        <label for="">Tổng:</label>
                        <span class="price-new">${(order.total).toLocaleString("vi-VN")}đ</span>
                    </div>
    
    `
}