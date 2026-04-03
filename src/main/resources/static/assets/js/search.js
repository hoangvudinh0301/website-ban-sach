
const params = new URLSearchParams(window.location.search);
const keyword = params.get("keyword") || "";

document.querySelector(".result").innerText = `Kết quả tìm kiếm: "${keyword}"`;

let size = 10;

async function loadBooks(page) {
    
    const url = `/book/search?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`;
    console.log(url)
    const res = await fetch(url);
    const data = await res.json();

    renderBooks(data.content);
    renderPagination(data.totalPages, data.number);
}


function renderBooks(books) {
    const container = document.querySelector(".product-grid");
    container.innerHTML = "";
    
    books.forEach(book => {
        let priceNow = book.price - book.price * book.discount / 100;
        container.innerHTML += `
                    <div class="product-card">
                        <a href="../../view/pages/book_detail.html?id=${book.id}" class="product-link">
                            <div class="product-img">
                                <img src="${book.images[0].imageUrl}" alt="">
                            </div>
                            <h3 class="product-name">${book.name}</h3>
                        </a>
                        <div class="price">
                            <span class="price-new">${priceNow}</span>
                            <span class="price-old">${book.price}</span>
                            <span class="discount">-${book.discount}%</span>
                        </div>
                        <div class="sold">Đã bán ${book.sold}</div>
                    </div>`
    });
}

function renderPagination(totalPages, currentPage) {
    
    const pagination = document.getElementById("pagination");

    let buttons = "";

    for (let i = 0; i < totalPages; i++) {

        buttons += `
           <button onclick="loadBooks(${i})"
            class="${i === currentPage ? "active" : ""}">
                ${i+1}
            </button>
        `
    }
    pagination.innerHTML = buttons;
}
loadBooks(0);