let userOrders = [];

async function fetchOrders() {
  const token = localStorage.getItem("token");

  const res = await fetch("/orders/my-order", {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token
    }
  });
  const data = await res.json();

  userOrders = data.result;
  renderOrders("all");
}
fetchOrders();
function renderOrders(status) {
  const orderList = document.querySelector(".order-list");
  orderList.innerHTML = "";
  console.log(userOrders);
  const filtered = status === "all"
  ? userOrders
    : userOrders.filter(order => order.status === status);
  if (filtered.length === 0) {
    orderList.innerHTML += `<span class="empty">Chưa có đơn hàng</span>`;
    console.log("oke")
    return;
  }
  console.log(filtered);
  filtered.forEach(order => {
    
    let itemsHTML = "";
    order.orderItems.forEach(item => {
      
      itemsHTML += `
      <div class="order-product">
        <div class="item-img"> 
          <img src="${item.bookImage?? '/assets/img/not_found.jpg'}" width="60">
        </div>
        <div>
          <p>${item.bookName}</p>
          <p>x${item.quantity}</p>
          <p>${item.price.toLocaleString("vi-VN")}đ</p>
        </div>
      </div>
            `;
          });
    let orderStatus = "";
    if (order.status === "PENDING") {
      orderStatus = "Chờ xác nhận - Đơn hàng của bạn đang chờ được xác nhận";
    }
    else if(order.status === "WAIT_SHIPMENT") {
      orderStatus = "Chờ vận chuyển - Đơn hàng của bạn sẽ được vận chuyển";
    } else if(order.status === "SHIPPING") {
      orderStatus = "Đang vận chuyển - Đơn hàng của bạn đang được vận chuyển";
    } else if(order.status === "COMPLETED") {
      orderStatus = "Đã hoàn thành - Đơn hàng của bạn đã được giao";
    } else {
      orderStatus = "Đã hủy - Bạn đã hủy đơn hàng";
    }
    orderList.innerHTML += `
    <div class="order-card" data-id="${order.id}">
    <div class="order-status">
    <span>Trạng thái: ${orderStatus}</span>
        </div>
        ${itemsHTML}
        </div>
        <div class="order-func"> 
        <span class="total">Tổng: ${order.total.toLocaleString()}đ</span>
        <div class="btn-group"> 
          <button 
            class="btn rate-btn"
            ${order.status !== "COMPLETED" ? "disabled" : ""}
            onclick="goToReview('${order.id}')">
            Viết đánh giá
          </button>
          <button class="btn btn-cancel"
            ${order.status !== "PENDING" ? "disabled" : ""}
            onclick="cancelOrder('${order.id}')">
            Huỷ
          </button>
          <button class="btn primary">Mua lại</button>
        </div>
        </div>
        `;
  });
}


const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelector(".tab.active").classList.remove("active");

        tab.classList.add("active");

        const status = tab.dataset.status;
        renderOrders(status);
    })
})
document.querySelector(".order-list").addEventListener("click", function(e) {

  const card = e.target.closest(".order-card");
  if (!card) return;

  const orderId = card.dataset.id;
  window.location.href = `order_detail.html?id=${orderId}`;
});
function goToReview(orderId) {
  window.location.href = `write_review.html?id=${orderId}`
}
async function cancelOrder(orderId) {
  const token = localStorage.getItem("token")
  const res = await fetch(`/orders/${orderId}/cancel`, {
    method: "PUT",
    headers: {
      "Authorization": "Bearer " + token
    }
  })

  if(res.ok) {
    alert("Đã hủy đơn hàng");
    fetchOrders();
  } else {
    const err = await res.json();
    alert(err.message);
  }
}