const form_register = document.forms['account'];
form_register.onsubmit = async (e) => {
    e.preventDefault();
    if (validateForm(form_register)) {
        await saveAddress();
    }
};

const province = document.getElementById("province");
const district = document.getElementById("district");
const ward = document.getElementById("ward");

const params = new URLSearchParams(window.location.search);
const addressId = params.get("id");

let currentAddress = null;

async function loadAddress() {

    if (!addressId) return;
    document.getElementById("add-address").innerText = "Cập nhật";
    const token = localStorage.getItem("token");

    const res = await fetch(`/users/addresses/${addressId}`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    currentAddress = data.result;

    document.getElementById("name").value = currentAddress.name;
    document.getElementById("phone").value = currentAddress.phone;
    document.getElementById("specific-address").value = currentAddress.specificAddress;
}

async function loadProvince() {

    const res = await fetch("https://provinces.open-api.vn/api/p/");
    const data = await res.json();

    data.forEach(p => {
        province.innerHTML += `<option value="${p.name}" data-id="${p.code}">${p.name}</option>`;
    });

    if (currentAddress) {
        province.value = currentAddress.province;
    }

    province.dispatchEvent(new Event("change"));
}

province.addEventListener("change", async function () {

    const selectedOption = this.options[this.selectedIndex];
    const provinceCode = selectedOption.dataset.id;

    district.disabled = true;
    ward.disabled = true;

    if (!provinceCode) return;

    const res = await fetch(`https://provinces.open-api.vn/api/p/${provinceCode}?depth=2`);
    const data = await res.json();

    district.disabled = false;
    data.districts.forEach(d => {
        district.innerHTML += `<option value="${d.name}" data-id="${d.code}">${d.name}</option>`;
    });

    if (currentAddress) {
        district.value = currentAddress.district;
    }

    district.dispatchEvent(new Event("change"));
});

district.addEventListener("change", async function () {

    const selectedOption = this.options[this.selectedIndex];
    const districtCode = selectedOption.dataset.id;

    ward.disabled = true;

    if (!districtCode) return;

    const res = await fetch(`https://provinces.open-api.vn/api/d/${districtCode}?depth=2`);
    const data = await res.json();

    ward.disabled = false;

    data.wards.forEach(w => {
        ward.innerHTML += `<option value="${w.name}">${w.name}</option>`;
    });

    if (currentAddress) {
        ward.value = currentAddress.ward;
    }

});

async function saveAddress() {

    const token = localStorage.getItem("token");

    const address = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        province: province.value,
        district: district.value,
        ward: ward.value,
        specificAddress: document.getElementById("specific-address").value
    };

    let url = "/users/addresses";
    let method = "POST";

    if (addressId) {
        url = `/users/addresses/${addressId}`;
        method = "PUT";
    }

    const res = await fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(address)
    });
    console.log(address);

    if (res.ok) {
        alert(addressId ? "Cập nhật địa chỉ thành công" : "Thêm địa chỉ thành công");
        localStorage.setItem("address", Date.now());
        window.location.href = "/view/pages/addresses.html";
    }

}


(async () => {
    await loadAddress();
    await loadProvince();
})();
