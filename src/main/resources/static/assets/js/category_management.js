const categoryList = document.querySelector(".category-list");
const token = localStorage.getItem("token");

let sortOrder = "asc"

async function renderCategories() {

    const response = await fetch(`/category/${sortOrder}`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });
    const categories = await response.json();

    categoryList.innerHTML = `
        <div class="category-header">
            <span>STT</span>
            <span>Tên danh mục</span>
            <span>Số lượng đầu sách</span>
            <span></span>
            <button id="sortBtn" onclick="toggleSort()">Sắp xếp ${sortOrder === "asc" ? "↓" : "↑"}</button>
        </div>
    `;
    let i = 1;
    categories.forEach(c => {
        categoryList.innerHTML += `
            <div class="category">
                <span>${i++}</span>
                <span>${c.name}</span>
                <span>${c.totalBooks}</span>
                <button class="btn-remove" data-id="${c.id}">
                    <i class="fa-solid fa-trash"></i>
                </button>
                
            </div>
        `;
    });
    attachDeleteEvent();

}

renderCategories();

function toggleSort(){

    if(sortOrder === "asc"){
        sortOrder = "desc";
    }else{
        sortOrder = "asc";
    }

    renderCategories();
}


const addCategory = document.getElementById("add-category");
if (addCategory) {
    addCategory.onclick = async (e) => {
        e.preventDefault();
        
        const categoryName = document.getElementById("category-name").value;
        const textDanger = document.querySelector(".text-danger");
        textDanger.innerHTML = ""
        const response = await fetch("/category", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                name: categoryName
            })
        });

        const data = await response.json();
        console.log(data);
        if (data.code !== 1000) {
            textDanger.innerText = data.message;
            return;
        }
        alert("Đã thêm danh mục");
        document.getElementById("category-name").value = "";
        renderCategories();
    }
}
function attachDeleteEvent() {

    const removeBtns = document.querySelectorAll(".btn-remove");

    removeBtns.forEach(btn => {
        btn.onclick = () => {

            const id = btn.dataset.id;
            openConfirm(id);
            confirmYes.onclick = async () => {
                await fetch(`/category/${id}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                });

                modal.classList.remove("active");
                renderCategories();
            }
        }
    });
}
