

async function loadAddress() {
    const token = localStorage.getItem("token");
    const res = await fetch("/users/addresses", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    const addresses = await res.json();
    console.log(addresses);

    const container = document.getElementById("address-list");
    container.innerHTML = "";

    addresses.result.forEach(a => {

        container.innerHTML += `
            <div class="address-item">
                <div>
                    <p><i class="fa-solid fa-location-dot"></i>  ${a.name} - ${a.phone}</p>
                    <p>${a.specificAddress}, ${a.ward}, ${a.district}, ${a.province}</p>
                </div>
                <button class="btn-modify" data-id="${a.id}">
                    <i class="fa-solid fa-pen-to-square"></i>
                 </button>
                <button class="btn-remove" data-id="${a.id}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });
}
loadAddress();


function updateAddress() {
    const address = JSON.parse(localStorage.getItem("address")) || [];
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const userAddress = address.find(a => a.userId === currentUser.id);

    if (!userAddress) {
        userAddress = { userId: currentUser.id };
        address.push(userAddress);
    }

    userAddress.name = document.getElementById("name").value;
    userAddress.phone = document.getElementById("phone").value;
    userAddress.province = document.getElementById("province").value;
    userAddress.district = document.getElementById("district").value;
    userAddress.ward = document.getElementById("ward").value;
    userAddress.specificAddress = document.getElementById("specific-address").value;

    localStorage.setItem("address", JSON.stringify(address));
    alert("Cap nhat thanh cong")
    
}
document.getElementById("add-address").onclick = () => {
    window.location.href = "/view/pages/add_address.html";
}
document.addEventListener("click", function(e) {
    if (e.target.closest(".btn-modify")) {
        const id = e.target.closest(".btn-modify").dataset.id;
        window.location.href = `/view/pages/add_address.html?id=${id}`;
    }
});
document.addEventListener("click", function(e) {
    if (e.target.closest(".btn-remove")) {
        const id = e.target.closest(".btn-remove").dataset.id;
        deleteAddress(id);
    }
});
async function deleteAddress(id){

    const confirmDelete = confirm("Bạn có chắc muốn xóa địa chỉ này?");
    if(!confirmDelete) return;

    const token = localStorage.getItem("token");

    const res = await fetch(`/users/addresses/${id}`,{
        method: "DELETE",
        headers:{
            "Authorization": "Bearer " + token
        }
    });

    if(res.ok){
        location.reload();
    }
}