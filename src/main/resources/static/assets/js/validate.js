function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('.form-group input, .form-group select');

    inputs.forEach(input => {
        clearError(input);

        if (input.dataset.required !== undefined && input.value.trim() === '') {
            showError(input, 'Không được để trống!');
            isValid = false;
            return;
        }

        if (input.dataset.email !== undefined && !input.value.includes('@')) {
            showError(input, 'Email không hợp lệ!');
            isValid = false;
            return;
        }

        if (input.dataset.min) {
            if (input.value.length < input.dataset.min) {
                showError(input, `Tối thiểu ${input.dataset.min} ký tự!`);
                isValid = false;
                return;
            }
        }

        if (input.dataset.confirm) {
            const original = form.querySelector(
                `input[name="${input.dataset.confirm}"]`
            );
            if (input.value !== original.value) {
                showError(input, 'Mật khẩu không khớp!');
                isValid = false;
                return;
            }
        }

        
    });

    return isValid;
}

function showError(input, message) {
    const group = input.closest('.form-group');
    const msg = group.querySelector('.error-msg');

    group.classList.add('error');
    msg.innerText = message;
}

function clearError(input) {
    const group = input.closest('.form-group');
    if (!group) return;

    const msg = group.querySelector('.error-msg');
    if (!msg) return;

    group.classList.remove('error');
    msg.innerText = '';
}

document.addEventListener('input', e => {
    if (e.target.closest('.form-group input')) {
        clearError(e.target);
    }
});

