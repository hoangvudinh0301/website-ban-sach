const productList = document.querySelector(".product-list");
const categorySelect = document.getElementById("category");
const publisherSelect = document.getElementById("publisher");
const adminSearchInput = document.getElementById("search-input");

const token = localStorage.getItem("token");

let allBooks = [];
let currentPage = 0;
let limit = 10;

const params = new URLSearchParams(window.location.search);
const pageParam = params.get("page");
if (pageParam) {
    currentPage = parseInt(pageParam);
}

async function loadCategoriesToSelect() {
    if (!categorySelect) return;
    
    const categories = await (await fetch("/category", {
        headers: {
            "Authorization": "Bearer " + token
        }
    })).json();

    categorySelect.innerHTML = `<option value="">Chọn danh mục</option>`;

    categories.forEach(c => {
        categorySelect.innerHTML += `
            <option value="${c.id}">${c.name}</option>`
    });
}

async function loadPublisherToSelect() { 
    if(!publisherSelect) return;

    const publishers = await (await fetch("/publisher", {
        headers: {
            "Authorization": "Bearer " + token
        }
    })).json();
    publisherSelect.innerHTML = `<option value="">Chọn nhà xuất bản</option>`;

    publishers.forEach(p => {
        publisherSelect.innerHTML += `
        <option value="${p.id}">${p.publisherName}</option>`
    })
}

loadCategoriesToSelect();
loadPublisherToSelect();
async function loadBooks(page = 0) {

    currentPage = page;

    const res = await fetch(`/book?page=${page}&size=${limit}`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    allBooks = data.content;

    renderBooks(data.content);
    renderPagination(data.totalPages, page);
}

function renderBooks(books) {

    productList.innerHTML = "";

    const fragment = document.createDocumentFragment();

    const header = document.createElement("div");
    header.className = "product-header";
    header.innerHTML = `
        <span>STT</span>
        <span>Ảnh</span>
        <span>Tên sản phẩm</span>
        <span>Giá</span>
        <span>Tồn kho</span>
        <span>Tác giả</span>
        <span></span>
        <span></span>
    `;
    fragment.appendChild(header);

    books.forEach((item, index) => {

        const div = document.createElement("div");
        div.className = "item";

        div.innerHTML = `
            <span>${index + 1}</span>
            <div class="book-img">
                <img src="${item.images?.[0]?.imageUrl ?? '/assets/img/not_found.jpg'}">
            </div>
            <span>${item.name}</span>
            <span>${item.price.toLocaleString()}đ</span>
            <span>${item.stock ?? 0}</span>
            <span>${item.author ?? "Chưa có"}</span>
            <button class="btn-modify" data-id="${item.id}">
                <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-remove" data-id="${item.id}">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        fragment.appendChild(div);
    });

    productList.appendChild(fragment);

} 

if (productList) {

    productList.addEventListener("click", async function(e) {
    
        if (e.target.closest(".btn-remove")) {
    
            const id = e.target.closest(".btn-remove").dataset.id;
    
            openConfirm(id);
            confirmYes.onclick = async () => {
                const res = await fetch(`/book/${id}`, {
                    
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                });
                modal.classList.remove("active");
                if (res.ok) {
                    loadBooks(currentPage);
                } else {
                    const err = await res.json();
                    alert(err.message);
                }
            };
        }
    
    });
}

if (productList) {
    loadBooks(0);    
}
if (adminSearchInput) {
    adminSearchInput.addEventListener("input", async function() {

        const keyword = this.value;

        const url = `/book/search?keyword=${encodeURIComponent(keyword)}&page=0&size=${limit}`;
        console.log(url)
        const res = await fetch(url);
        const data = await res.json();
        renderBooks(data.content);
        renderPagination(data.totalPages, 0);
    });
}
const addProductBtn = document.querySelector(".btn-add-product");

if (addProductBtn) {
    addProductBtn.onclick = () => {
        window.location.href = "add-product.html";
    }
}
document.addEventListener("click", function(e) {
    if (e.target.closest(".btn-modify")) {
        const id = e.target.closest(".btn-modify").dataset.id;
        window.location.href = `add-product.html?id=${id}`;
    }
});
