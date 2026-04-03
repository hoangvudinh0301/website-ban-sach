const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadBook() {

    const res = await fetch(`/book/${id}`);

    if (!res) {
        return;
    }
    const book = await res.json();

    renderBook(book);
}

loadBook();
function initSlider() {
    let index = 0;
    const slides = document.querySelectorAll(".slide");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[i].classList.add("active");
    }

    nextBtn.onclick = () => {
        index = (index + 1) % slides.length;
        showSlide(index);
    };

    prevBtn.onclick = () => {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    };
}

function renderBook(book) {

    const sliderTrack = document.querySelector(".slider-track");
    const bookInfor = document.querySelector(".book-infor")
    if (book) {
        book.images.forEach((image, index) => {
            console.log(image);
            const slide = document.createElement("div");
            slide.classList.add("slide");
    
            if (index === 0) {
                slide.classList.add("active");
            }
    
            const img = document.createElement("img");
            img.src = image.imageUrl;
            img.alt = book.name;
    
            slide.appendChild(img);
            sliderTrack.appendChild(slide);
        });
        initSlider();

        let priceNow = book.price - book.price * book.discount/100;
        bookInfor.innerHTML = `
            <span class="book-title">${book.name}</span>
    
            <div class="price">
                <div class="price-new">${priceNow.toLocaleString("vi-VN")}đ</div>
                <div class="price-old">${book.price.toLocaleString("vi-VN")}đ</div>
                <div class="discount">-${book.discount}%</div>
            </div>
            <div class="rating">
                <i class="fa-solid fa-star"></i>
                <div class="rate-value">
                    <span class="rate">${book.avgRating.toFixed(1)}</span>  
                    <span>/</span>
                    <span>5</span>
                    <span class="no-rating">(${book.reviewCount} đánh giá)</span>            
                </div>
            </div>
            <div class="sold">
                <span>Đã bán ${book.sold}</span>
            </div>
            <div class="btn-group">
                <button class="btn" id="add-to-cart">Thêm vào giỏ hàng</button>
                <button class="btn primary" id="buy-now">Mua ngay</button>
            </div>
        ` + bookInfor.innerHTML;
        document.querySelector(".description article").innerText = book.description
    }

    document.getElementById("name").innerText = book.name;
    document.getElementById("author").innerText = book.author;
    document.getElementById("category").innerText = book.category.name;
    document.getElementById("no-pages").innerText = book.noPages;
    document.getElementById("publisher").innerText = book.publisher.publisherName;
    document.getElementById("year-of-publish").innerText = book.yearOfPublication;
    document.getElementById("size").innerText = book.size;
    document.getElementById("cover").innerText = book.cover;
    document.getElementById("description").innerText = book.description;
    document.getElementById("weight").innerText = book.weight;
    document.getElementById("add-to-cart").onclick = function () {
        addToCart(id);
        alert("Đã thêm vào giỏ hàng");
    }
    document.getElementById("buy-now").onclick = () => {
        buyNow(id);
    }
}
async function addToCart(bookId) {
    
    const token = localStorage.getItem("token")
    const res = await fetch("/cart/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            bookId: bookId,
            quantity: 1
        })
    })
    console.log(res);
    if (res.ok) {
        updateCartBadge();
    }
}
async function buyNow(bookId) {
    const token = localStorage.getItem("token")
    const res = await fetch("/cart/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            bookId: bookId,
            quantity: 1
        })
    })
    console.log(res);
    if (res.ok) {
        updateCartBadge();
        window.location.href = "cart.html";
    }
}
function renderStars(rating) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += `<i class="fa-solid fa-star ${i <= rating ? "active" : ""}"></i>`;
    }
    return html;
}
async function renderReviews() {
    const reviewList = document.getElementById("review-list");
    const res = await fetch(`/reviews/${id}`, {
        method: "GET",
    })    

    const data = await res.json();
    const bookReviews = data.result;

    bookReviews.forEach (r => {
        reviewList.innerHTML += `
        <div class="review-item">
                    <div class="review-header">
                        <span class="review-user">${r.userName}</span>
                        <div class="review-stars">
                        ${renderStars(r.rate)}
                        </div>
                    </div>
                    <p>${r.comment}</p>
                    <p class="rating-date"> ${new Date(r.createdAt).toLocaleString("vi-VN")} </p>
                </div>
      `;
    });

}
renderReviews();