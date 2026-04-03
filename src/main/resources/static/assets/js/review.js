const yourReviews = document.querySelector(".content");

async function loasReviews() {
    const token = localStorage.getItem("token")
    const res = await fetch("/reviews/my-review", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })    

    const data = await res.json();
    const userReviews = data.result;

    if (yourReviews) {
        userReviews.forEach(r => {
            yourReviews.innerHTML += `
                <div class="item-review">
                    <img src="${r.bookImage}">
                    <div>
                        <span>${r.bookName}</span>
                        <div class="review">
                            <div class="review-stars">
                            ${renderStars(r.rate)}
                            </div>
                            <p>${r.comment}</p>
                            <span class="rating-date"> ${new Date(r.createdAt).toLocaleString("vi-VN")} </span>
                        </div>
                    </div>
                </div>
            `
        })
    }
}
loasReviews();
function renderStars(rating) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += `<i class="fa-solid fa-star ${i <= rating ? "active" : ""}"></i>`;
    }
    return html;
}