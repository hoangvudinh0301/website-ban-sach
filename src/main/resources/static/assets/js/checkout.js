const checkoutItems = JSON.parse(localStorage.getItem("checkoutItems")) || [];
const token = localStorage.getItem("token");
window.addEventListener("storage", function (event) {
    if (event.key === "address") {
        this.location.reload();
    }
});

async function loadAddress() {
    const orderAddress = document.querySelector(".order-address");
    const res = await fetch("/users/addresses", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    const data = await res.json();
    const addresses = data.result;
    console.log(addresses);
    addresses.forEach(a => {
        orderAddress.innerHTML += `
            <div class="address-list">
                <div class="address">
                    <input type="radio" name="address" value="${a.id}">
                    <span>
                        ${a.name}, 
                        ${a.phone}, 
                        ${a.specificAddress}, 
                        ${a.ward}, 
                        ${a.district}, 
                        ${a.province}
                    </span>
                    <button class="change-address" data-id="${a.id}">Chỉnh sửa</button>
                </div>
            </div>
        `;
    });
    orderAddress.innerHTML += `
        <button class="add-address">+ Thêm địa chỉ</button>
    `;
    document.querySelectorAll(".change-address").forEach(btn => {
    btn.onclick = () => {
        const id = btn.dataset.id;
        window.open(`/view/pages/add_address.html?id=${id}`, "_blank");
    }
    });
    document.querySelector(".add-address").onclick = () => {
        window.open(`/view/pages/add_address.html`, "_blank");
    }
}
loadAddress();
let total = 0;
async function loadProducts() {
    const itemList = document.querySelector(".item-list");

    const books = await Promise.all(
        checkoutItems.map(item =>
            fetch(`/book/${item.bookId}`).then(r => r.json())
        )
    );

    books.forEach((book, index) => {

        const item = checkoutItems[index];
        const priceNew = book.price - (book.price * book.discount / 100);

        itemList.innerHTML += `
            <div class="item"> 
                <span>${index + 1}</span>
                <div class="book-img">
                    <img src="${book.images[0].imageUrl}">
                    <p class="book-title">${book.name}</p> 
                </div>
                <div>
                    <span class="price-new">${priceNew}</span>
                </div>
                <div>
                    <span>x${item.quantity}</span>
                </div>
            </div>
        `;

        total += priceNew * item.quantity;

    });

}

async function initBill() {
    await loadProducts();
    
    let shippingFee = 35000

    document.querySelector(".order-bill").innerHTML += `
                    <div class="bill-line">
                        <label for="">Thành tiền:</label>
                        <span>${total.toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div class="bill-line">
                        <label for="">Phí vận chuyển:</label>
                        <span>${shippingFee.toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div class="bill-line">
                        <label for="">Tổng:</label>
                        <span class="price-new">${(total + shippingFee).toLocaleString("vi-VN")}đ</span>
                    </div>
                    <button class="pay">Xác nhận thanh toán</button>
    
    `

    document.querySelector(".pay").onclick = handelPay;
}
initBill();
function getSelectedAddress() {
    const selected = document.querySelector('input[name="address"]:checked');
    return selected ? selected.value : null;
}
function getPayMethod() {
    const method = document.querySelector('input[name="method"]:checked')
    return method ? method.value : null;
}

async function handelPay() {
    const addressId = getSelectedAddress();
    const payMethod = getPayMethod();

    if (!addressId) {
        alert("Vui lòng thêm địa chỉ");
        return;
    }

    if (!payMethod) {
        alert("Vui lòng chọn phương thức thanh toán");
        return;
    }

    // 👉 Tạo order trước
    const data = await createOrder(addressId, payMethod);
    if (!data) return;

    const order = data.result;

    // 👉 Thanh toán chuyển khoản
    if (payMethod === "bank") {
        const modal = document.querySelector(".modal");
        modal.classList.add("active");

        renderVietQR(order.id, order.total);

        document.querySelector(".pay-confirm").onclick = (e) => {
            e.target.disabled = true;
            e.target.innerText = "Đang xử lý...";
            window.location.href = "your_order.html";
        };

        return;
    }

    window.location.href = "your_order.html";
}
async function createOrder(addressId, payMethod) {
    const orderRequest = {
        addressId: addressId,
        cartItemIds: checkoutItems.map(item => item.cartItemId),
        note: document.getElementById("order-note").value,
        payMethod: payMethod 
    };

    const res = await fetch("/orders/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(orderRequest)
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message);
        return null;
    }

    updateOrderBadge();
    return data;
}
function renderVietQR(orderId, amount) {
    const bank = "MBBank";
    const account = "0389054620";
    const name = "DINH HOANG VU";

    const qrUrl = `https://img.vietqr.io/image/${bank}-${account}-compact2.png?amount=${amount}&addInfo=${orderId}&accountName=${encodeURIComponent(name)}`;


    document.querySelector(".qr-box").innerHTML = `
        <img src="${qrUrl}" alt="QR VietQR"/>
        <button class="pay-confirm">Xác nhận thanh toán</button>
    `;
}

// document.querySelector(".pay").onclick = () => {
//     if (!checkAddress) {
//         alert("Vui lòng thêm địa chỉ");
//         return;
//     }
//     const newOrder = {
//         id: Date.now(),
//         userId: currentUser.id,
//         items: selectedProducts,
//         status: "pending",
//         total: total + shippingFee,
//         note: document.getElementById("order-note").value,
//         createdAt: new Date().toLocaleString(),
//         address: {
//             name: userAddress.name,
//             phone: userAddress.phone,
//             specificAddress: userAddress.specificAddress,
//             ward: userAddress.ward,
//             district: userAddress.district,
//             province: userAddress.province
//         }
//     };
    
//     orders.push(newOrder);
//     localStorage.setItem("orders", JSON.stringify(orders));
//     updateOrderBadge();
//     updateItemSold();
//     window.location.href = "your_order.html"
// }

// function updateItemSold() {
//     selectedProducts.forEach(item => {
//         const book = books.find(p => p.id === item.id);

//         if (book) {
//             book.sold += item.quantity;
//         }
//     })
//     localStorage.setItem("books", JSON.stringify(books));
// }
