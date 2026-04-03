const token = localStorage.getItem("token");

const limit = 10;
async function loadBooks(page = 0) {

    const res = await fetch(`/book?page=${page}&size=${limit}`);
    const data = await res.json();
    console.log(data);

    renderBooks(data.content)
    renderPagination(data.totalPages, page)
}
loadBooks(0);
async function loadBestSellers() {

    const res = await fetch(`/book/best-sellers`);
    const data = await res.json();

    renderBestSellers(data)
}
loadBestSellers();