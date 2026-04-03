

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const category = params.get("category");
const container = document.getElementById("product-grid");
const title = document.getElementById("category-title");
let books = [];
async function loadBooks(page = 0) {
    limit = 10;
 
    const res = await fetch(`/book/category/${id}?page=${page}&size=${limit}`);
    const data = await res.json();
   
    document.title = category;
    title.innerHTML += `<a href=""><h3>${category}</h3></a>`;
    renderBooks(data.content);
    renderPagination(data.totalPages, page)
}
loadBooks(0);
