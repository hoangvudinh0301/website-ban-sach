async function renderBooks(books){
    const productGrid = document.querySelector(".product-grid");
    productGrid.innerHTML = "";
    books.forEach(book => {
        let priceNow = book.price - book.price * book.discount / 100;
        productGrid.innerHTML += `  
                <div class="product-card">
                    <a href="../../view/pages/book_detail.html?id=${book.id}" class="product-link">
                        <div class="product-img">
                            <img src="${book.images[0].imageUrl}" alt="">
                        </div>
                        <h3 class="product-name">${book.name}</h3>

                    </a>
                    <div class="rating">
                        ${renderStars(book.avgRating || 0)}
                    </div>         
                    <div class="price">
                        <span class="price-new">${priceNow.toLocaleString()}đ</span>
                        <span class="price-old">${book.price.toLocaleString()}</span>
                        <span class="discount">-${book.discount}%</span>
                    </div>
                    <div class="sold">Đã bán ${book.sold || 0}</div>
                </div>`
        });
}
async function renderBestSellers(trendings){
    const productGrid = document.querySelector(".trending-grid");
    productGrid.innerHTML = "";

    trendings.forEach((book, index) => {

        let priceNow = book.price - book.price * book.discount / 100;

        productGrid.innerHTML += `  
            <div class="product-card">

                <div class="top-badge">TOP ${index + 1}</div>

                <a href="../../view/pages/book_detail.html?id=${book.id}" class="product-link">
                    <div class="product-img">
                        <img src="${book.images[0].imageUrl}" alt="">
                    </div>

                    <h3 class="product-name">${book.name}</h3>
                </a>

                <div class="rating">
                    ${renderStars(book.avgRating || 0)}
                </div>         

                <div class="price">
                    <span class="price-new">${priceNow.toLocaleString()}đ</span>
                    <span class="price-old">${book.price.toLocaleString()}đ</span>
                    <span class="discount">-${book.discount}%</span>
                </div>

                <div class="sold">Đã bán ${book.sold || 0}</div>

            </div>`;
    });
}
function renderStars(avg) {
    let html = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(avg)) {
            html += `<i class="fa-solid fa-star active"></i>`;
        } 
        else if (i - avg < 1) {
            html += `<i class="fa-solid fa-star-half-stroke active"></i>`;
        } 
        else {
            html += `<i class="fa-regular fa-star"></i>`;
        }
    }

    return html;
}

