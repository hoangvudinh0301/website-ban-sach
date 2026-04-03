
const publisherList = document.querySelector(".publisher-list");
const token = localStorage.getItem("token");
async function renderPublisher(){

    const response = await fetch("/publisher", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });
    const publisher = await response.json();
    console.log(publisher);

    publisherList.innerHTML = "";

    publisherList.innerHTML += `
                    <div class="category-header">
                        <span>STT</span>
                        <span>Tên danh mục</span>
                        <span></span>
                        <span></span>
                    </div>
    `
    let i = 1;
    publisher.forEach(p => {
        publisherList.innerHTML += `
            <div class="publisher">
                <span>${i++}</span>
                <span>${p.publisherName}</span>
                <button class="btn-remove" data-id=${p.id}>
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `
    })

    attachDeleteEvent();
}
renderPublisher();
const addPublisher = document.getElementById("add-publisher");
if (addPublisher) {
    addPublisher.onclick = async (e) => {
        e.preventDefault();

        const publisherName = document.getElementById("publisher-name").value;
        const textDanger = document.querySelector(".text-danger");  

        console.log(publisherName);
        textDanger.innerHTML = "";

        const response = await fetch("/publisher", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                publisherName: publisherName
            })
        })

        const data = await response.json();
        console.log(data);
        if (data.code !== 1000) {
            textDanger.innerHTML = data.message;
            return;
        }
        document.getElementById("publisher-name").value = "";
        alert("Đã thêm NXB mới");
        renderPublisher();
    }
}
function attachDeleteEvent() {

    const removeBtn = document.querySelectorAll(".btn-remove")
    
    if (removeBtn) {
        removeBtn.forEach(btn => {
            btn.onclick = () => {
                const id = btn.dataset.id;
                openConfirm(id);
                confirmYes.onclick = async () => {
                    
                    const response = await fetch(`/publisher/${id}`, {
                        method: "DELETE",
                        headers: {
                            "Authorization": "Bearer " + token
                        }
                    });
                    console.log(response);
                    if (!response.ok) {
                        alert("Xóa thất bại");
                        return;
                    }
                    modal.classList.remove("active");
                    renderPublisher();
                };
            }
        })
    
    }
}
