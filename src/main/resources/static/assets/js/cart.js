const cartList = document.querySelector(".cart-list");
const billDetail = document.querySelector(".bill-detail");
const totalPrice = document.querySelector(".total-price");

let cart = null;

async function loadCart() {
    const token = localStorage.getItem("token");
    const res = await fetch("/cart/my-cart", {
        headers: { "Authorization": "Bearer " + token }
    });

    const data = await res.json();
    cart = data.result;
    
    if (typeof updateCartBadge === "function") updateCartBadge();
    
    await renderCart();
    updateBill(); 
}

loadCart();

async function renderCart() {
    if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
        cartList.innerHTML = `<div style="padding: 20px;">Chưa có sản phẩm trong giỏ hàng</div>`;
        return;
    }

    const itemTemplates = await Promise.all(cart.cartItems.map(async (item) => {
        const bookRes = await fetch(`/book/${item.bookId}`);
        const book = await bookRes.json();
        const priceNew = book.price - (book.price * book.discount / 100);

        return `
            <div class="item" data-id="${item.id}">
                <input type="checkbox" class="book-check" data-id="${book.id}">
                <div class="book-img">
                    <img src="${book.images[0]?.imageUrl || ''}" alt="${book.name}">
                    <div>
                        <p class="book-title">${book.name}</p>
                        <span>${priceNew.toLocaleString("vi-VN")}đ</span>
                        <span class="price-old">${book.price.toLocaleString("vi-VN")}đ</span>
                    </div>
                </div>
                <div>
                    <span class="price-new" data-price="${priceNew}">${priceNew.toLocaleString("vi-VN")}đ</span>
                </div>
                <div class="quantity">
                    <button class="minus"><i class="fa-solid fa-minus"></i></button>
                    <span class="count" value="${item.quantity}">${item.quantity}</span>
                    <button class="plus"><i class="fa-solid fa-plus"></i></button>
                </div>
                <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    }));

    cartList.innerHTML = `
        <div class="cart-header">
            <input type="checkbox" id="selectAll">
            <span>Chọn tất cả</span>
            <span>Thành tiền</span>
            <span>Số lượng</span>
            <span>Thao tác</span>
        </div>
        ${itemTemplates.join('')}
    `;
}

cartList.addEventListener("change", (e) => {
    if (e.target.classList.contains("book-check")) {
        const allChecks = document.querySelectorAll(".book-check");
        const selectAll = document.getElementById("selectAll");
        selectAll.checked = [...allChecks].every(c => c.checked);
        updateBill();
    }

    if (e.target.id === "selectAll") {
        const allChecks = document.querySelectorAll(".book-check");
        allChecks.forEach(c => c.checked = e.target.checked);
        updateBill();
    }
});

cartList.addEventListener("click", async (e) => {
    const item = e.target.closest(".item");
    if (!item) return;
    const id = item.dataset.id;

    if (e.target.closest(".plus")) {
        updateQuantity(id, 1);
    } else if (e.target.closest(".minus")) {
        const currentQty = parseInt(item.querySelector(".count").innerText);
        if (currentQty > 1) updateQuantity(id, -1);
    } else if (e.target.closest(".delete-btn")) {
        if (confirm("Xóa sản phẩm này khỏi giỏ hàng?")) deleteItem(id);
    }
});

async function updateQuantity(cartItemId, delta) {
    const token = localStorage.getItem("token");
    await fetch("/cart/modify", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ id: cartItemId, quantity: delta })
    });
    loadCart();
}

async function deleteItem(cartItemId) {
    const token = localStorage.getItem("token");
    await fetch(`/cart/${cartItemId}`, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + token }
    });
    loadCart();
}

function updateBill() {
    if (!billDetail) return;
    billDetail.innerHTML = "";
    let total = 0;

    document.querySelectorAll(".item").forEach(item => {
        const checkbox = item.querySelector(".book-check");
        if (checkbox && checkbox.checked) {
            const name = item.querySelector(".book-title").innerText;
            const qty = Number(item.querySelector(".count").innerText);
            const price = Number(item.querySelector(".price-new").dataset.price);

            billDetail.innerHTML += `
                <div class="bill-item" style="display:flex; justify-content:space-between; margin-bottom:5px;">
                    <span>${name}</span>
                    <span>x${qty}</span>
                </div>
            `;
            total += price * qty;
        }
    });

    totalPrice.innerText = total.toLocaleString("vi-VN") + "đ";
}

const orderBtn = document.querySelector(".order-btn");
if (orderBtn) {
    orderBtn.onclick = () => {
        const selectedItems = [];
        document.querySelectorAll(".book-check:checked").forEach(cb => {
            const item = cb.closest(".item");
            const quantity = Number(item.querySelector(".count").innerText);
            selectedItems.push({
                cartItemId: item.dataset.id,
                bookId: cb.dataset.id,
                quantity: Number(quantity)
            });
        });

        if (selectedItems.length === 0) {
            alert("Vui lòng chọn ít nhất một sản phẩm!");
            return;
        }
        localStorage.setItem("checkoutItems", JSON.stringify(selectedItems));
        window.location.href = "checkout.html";
    };
}