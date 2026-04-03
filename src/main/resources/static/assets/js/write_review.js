const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");
const itemList = document.querySelector(".item-list");
let order = null;

async function loadOrder() {
    const token = localStorage.getItem("token");
    try {
        const res = await fetch(`/orders/${orderId}`, {
            method: "GET",
            headers: { "Authorization": "Bearer " + token }
        });
        const data = await res.json();
        order = data.result;
        
        await renderReviewList();
    } catch (error) {
        console.error("Lỗi khi tải đơn hàng:", error);
    }
}

async function renderReviewList() {
    if (!order || !order.orderItems) return;

    const itemHtmlPromises = order.orderItems.map(async (item) => {
        const status = await checkReviewStatus(item.bookId);
        const isReviewed = status.result;

        return `
            <div class="item-review" data-id="${item.bookId}">
                <img src="${item.bookImage}" alt="${item.bookName}">
                <form>
                    <div class="form-group">
                        <label>Điểm đánh giá</label>
                        <select class="rating">
                            <option value="5">5 ⭐</option>
                            <option value="4">4 ⭐</option>
                            <option value="3">3 ⭐</option>
                            <option value="2">2 ⭐</option>
                            <option value="1">1 ⭐</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Đánh giá</label>
                        <textarea class="comment" placeholder="Nhập đánh giá của bạn..."></textarea>
                    </div>
                    <button type="button" 
                            class="sent-review-btn update-btn ${isReviewed ? 'sent-review' : ''}" 
                            ${isReviewed ? 'disabled' : ''}>
                        ${isReviewed ? 'Đã đánh giá' : 'Gửi đánh giá'}
                    </button>
                </form>
            </div>
        `;
    });

    const htmlArray = await Promise.all(itemHtmlPromises);
    
    itemList.innerHTML = htmlArray.join("");

    bindReviewEvents();
}

function bindReviewEvents() {
    const reviewBtns = document.querySelectorAll(".sent-review-btn:not([disabled])");

    reviewBtns.forEach(btn => {
        btn.onclick = async (e) => {
            const parent = btn.closest(".item-review");
            const bookId = parent.dataset.id;
            const rating = parent.querySelector(".rating").value;
            const comment = parent.querySelector(".comment").value;
            const token = localStorage.getItem("token");

            btn.innerText = "Đang gửi...";
            btn.disabled = true;
            const review = {
                bookId: bookId,
                rate: Number(rating),
                comment: comment
            }
            console.log(review);
            try {
                const res = await fetch("/reviews", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        bookId: bookId,
                        rate: Number(rating),
                        comment: comment
                    })
                });
                console.log(res);
                if (res.ok) {
                    alert("Cảm ơn bạn đã đánh giá!");
                    btn.innerText = "Đã đánh giá";
                    btn.classList.add("sent-review");
                } else {
                    throw new Error("Gửi thất bại");
                }
            } catch (err) {
                alert("Có lỗi xảy ra, vui lòng thử lại.");
                btn.innerText = "Gửi đánh giá";
                btn.disabled = false;
            }
        };
    });
}

async function checkReviewStatus(itemId) {
    const token = localStorage.getItem("token");
    try {
        const res = await fetch(`/reviews/check/${itemId}`, {
            headers: { "Authorization": "Bearer " + token }
        });
        return await res.json();
    } catch {
        return { result: false };
    }
}

loadOrder();