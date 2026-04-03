function renderPagination(totalPages, currentPage) {

    const pagination = document.getElementById("pagination");

    let html = "";

    if (currentPage > 0) {
        html += `<button onclick="loadBooks(${currentPage - 1})">Prev</button>`;
    }

    for (let i = 0; i < totalPages; i++) {

        html += `
        <button 
        onclick="loadBooks(${i})"
        class="${i === currentPage ? 'active' : ''}">
        ${i + 1}
        </button>
        `;
    }

    if (currentPage < totalPages - 1) {
        html += `<button onclick="loadBooks(${currentPage + 1})">Next</button>`;
    }

    pagination.innerHTML = html;
}