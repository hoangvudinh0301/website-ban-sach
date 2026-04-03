
function loadHTML(id, file, add_class = 0) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            const container = document.getElementById(id);
            if (!container) return;

            container.innerHTML = data;
            if (id === "sidebar" || id === "admin-sidebar") {
                const role = localStorage.getItem("role");
                if (role !== "ADMIN") {
                    container.querySelectorAll(".admin-only").forEach(el => {
                        el.style.display = "none";
                    });
                }
            }
            if (id === "header") {
                search();
                updateCartBadge();
                updateOrderBadge();
                renderCategories();
            }

            if (id === "proposal" && typeof initProposal === "function") {
                initProposal();
            }

            if (id === "admin-sidebar") {
                initSidebar();
            }
            if (add_class === 1) {
                const page = document.body.dataset.page;
                const items = document.querySelectorAll(".sidebar-item");
                const submenu = document.querySelector(".submenu");
                items.forEach(item => {
                    if (item.dataset.page === page) {
                        if (submenu) {
                            submenu.classList.add("active");
                        }
                        if (item) {
                            item.classList.add("active");
                        }
                    }
                });
            }
        })
        .catch(err => console.log("Lỗi load:", err));
}

loadHTML("header", "../sections/header.html");
loadHTML("trending", "../sections/trending.html");
loadHTML("proposal", "../sections/proposal_section.html");
loadHTML("footer", "../sections/footer.html");
loadHTML("sidebar", "../sections/sidebar.html", 1);
loadHTML("admin-sidebar", "../sections/admin_sidebar.html", 1);
async function updateCartBadge() {
    const badge = document.querySelector(".cart-badge");
    if (!badge) return;

    const token = localStorage.getItem("token")

    const res = await fetch("/cart/my-cart", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    if (!res.ok) {
        badge.style.display = "none";
        return;
    }
    const data = await res.json();
    const cart = data.result;

    if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
        badge.style.display = "none";
        return;
    }

    let total = 0;
    cart.cartItems.forEach(item => {
        total += item.quantity;
    });

    badge.innerText = total;
    badge.style.display = total > 0 ? "block" : "none";
}

async function updateOrderBadge() {
    const badge = document.querySelector(".order-badge");
    if (!badge) return;

    const token = localStorage.getItem("token")

    const res = await fetch("/orders/my-order", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    if (!res.ok) {
        badge.style.display = "none";
        return;
    }
    const data = await res.json();
    const order = data.result;

    if (!order || order.length === 0) {
        badge.style.display = "none";
        return;
    }

    badge.innerText = order.length;
    badge.style.display = order.length > 0 ? "block" : "none";
}
function logout() {
    localStorage.removeItem("token");
    window.location.href = "home.html";
}
function search() {
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    
    searchBtn.onclick = () => {
        const keyword = searchInput.value.toLowerCase().trim();
    
        window.location.href = `search.html?keyword=${keyword}`;
    }
}
async function renderCategories() {
    const headerMenu = document.querySelector(".header-menu")
    const res = await (await fetch("/category")).json();
    headerMenu.innerHTML = "";
    res.forEach(c => {
        headerMenu.innerHTML += `
            <div class="menu-item">
                <a href="category.html?id=${c.id}&category=${c.name}">${c.name}</a>
            </div>
        `
    })
}
