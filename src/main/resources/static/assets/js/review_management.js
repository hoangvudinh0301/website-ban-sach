
async function renderReviews() {
    const token = localStorage.getItem("token")
    const res = await fetch("/reviews", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })    

    const data = await res.json();
    const reviews = data.result;
    const reviewList = document.querySelector(".review-list");
    reviewList.innerHTML = "";
    let i = 1;
    reviews.forEach(r => {
        reviewList.innerHTML += `
            <div class="review">
                    <span>${i++}</span>
                    <div class="book-img">
                        <img src="${r.bookImage}">
                    </div>
                    <span>${r.userName}</span>
                    <span class="review-stars">${renderStars(r.rate)}</span>
                    <span>${r.comment}</span>
                    <button class="btn-modify" onclick="toggleReview('${r.id}')">
                        ${r.visible ? "Ẩn" : "Hiện"}
                    </button>
            </div>
        `
    })
}
renderReviews();
async function toggleReview(reviewId) {
    const token = localStorage.getItem("token")
    const res = await fetch(`/reviews/${reviewId}/visibility`, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    if (res.ok) {
        alert("Đã thay đổi trạng thái");
        renderReviews();
    }
}
function renderStars(rating) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += `<i class="fa-solid fa-star ${i <= rating ? "active" : ""}"></i>`;
    }
    return html;
}