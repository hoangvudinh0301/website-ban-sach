const editId = params.get("id");
const btn = document.getElementById("add-product");
let isEdit = false;
let currentBook = null;

async function loadBook() {
    if (!editId) {
        return;
    }

    currentBook = await (await fetch(`/book/${editId}`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    })).json();

    if(currentBook) {
        isEdit = true;
        fillForm(currentBook);
    }
}
loadBook();
let currentBookImages = [];
function fillForm(currentBook) {
    document.querySelector(".admin-title").innerText = "Sửa sản phẩm";

    document.getElementById("name").value = currentBook.name;
    document.getElementById("author").value = currentBook.author;
    document.getElementById("category").value = currentBook.category.id;
    document.getElementById("price").value = currentBook.price;
    document.getElementById("discount").value = currentBook.discount;
    document.getElementById("stock").value = currentBook.stock;
    document.getElementById("description").value = currentBook.description;
    document.getElementById("publisher").value = currentBook.publisher.id;
    document.getElementById("weight").value = currentBook.weight;
    document.getElementById("no-pages").value = currentBook.noPages;
    document.getElementById("size").value = currentBook.size;
    document.getElementById("year-of-publish").value = currentBook.yearOfPublication;
    currentBookImages = currentBook.images.map(i => i.imageUrl);
    renderPreview();

    btn.innerText = "Cập nhật";
}

function renderPreview() {
    const previewContainer = document.getElementById("preview-container");
    
    previewContainer.innerHTML = "";
    
    currentBookImages.forEach(url => {
        const div = document.createElement("div");
        div.classList.add("preview-item");
        
        div.innerHTML = `
        <img src="${url}">
        <button class="remove-btn">x</button>
        `;
        
        div.querySelector(".remove-btn").onclick = () => {
            const index = currentBookImages.indexOf(url);
            currentBookImages.splice(index, 1);
            div.remove();
        };
        
        previewContainer.appendChild(div);
    });
}
const imageInput = document.getElementById("image");
const previewContainer = document.getElementById("preview-container");

let selectedImages = [];
if (imageInput) {

    imageInput.addEventListener("change", function () {
    
        const files = Array.from(this.files);
    
        files.forEach(file => {
    
            selectedImages.push(file);
            const reader = new FileReader();
    
            reader.onload = function (e) {
    
                const base64 = e.target.result;
    
                const div = document.createElement("div");
                div.classList.add("preview-item");
    
                div.innerHTML = `
                    <img src="${base64}">
                    <button class="remove-btn">x</button>
                `;
    
                div.querySelector(".remove-btn").onclick = () => {
    
                    const index = selectedImages.indexOf(file);
                    selectedImages.splice(index, 1);
    
                    div.remove();
                };
    
                previewContainer.appendChild(div);
            };
    
            reader.readAsDataURL(file);
        });
    
    });
}
const addBook = document.getElementById("add-product");
const productForm = document.forms['product']

if (addBook) {
    addBook.onclick = async (e) => {

        e.preventDefault();
        if (validateForm(productForm)){
            btn.innerText = "Đang tải...";
            await addProduct();
        }
    }
}

async function addProduct() {

    const formData = new FormData();
    const bookData = {
        name: document.getElementById("name").value,
        author: document.getElementById("author").value,
        categoryId: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        discount: Number(document.getElementById("discount").value),
        noPages: Number(document.getElementById("no-pages").value),
        weight: Number(document.getElementById("weight").value),
        publisherId: document.getElementById("publisher").value,
        yearOfPublication: Number(document.getElementById("year-of-publish").value),
        size: document.getElementById("size").value,
        cover: document.getElementById("cover").value,
        stock: Number(document.getElementById("stock").value),
        description: document.getElementById("description").value,
        remainImages: currentBookImages
    };
    formData.append(
        "book",
        new Blob([JSON.stringify(bookData)], { type: "application/json" })
    );
    console.log(bookData);
    if (selectedImages.length > 0) {
        selectedImages.forEach(file => {
            formData.append("files", file);
        });
    }
    
    let url = "/book";
    let method = "POST";

    if (isEdit) {
        url = `/book/${editId}`;
        method = "PUT";
    }

    const res = await fetch(url, {
        method: method,
        headers: {
            "Authorization": "Bearer " + token
        },
        body: formData
    });

    if (res.ok) {
        alert(isEdit ? "Cập nhật thành công" : "Đã thêm sản phẩm");
        window.location.href = "product_management.html";
    } else {
        console.log(await res.json());
    }
}

