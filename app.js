
// 1. Form switch karne ka function
function showForm(id) {
    // Tamam forms ko hide karo
    document.querySelectorAll('.form-container').forEach(f => f.classList.remove('active'));
    // Sirf matlooba form dikhao
    const targetForm = document.getElementById(id);
    if (targetForm) {
        targetForm.classList.add('active');
    }
}

// 2. Page load hote hi URL check karne ka logic
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');

    if (action === 'signup') {
        // Agar URL mein ?action=signup hai toh Signup form dikhao
        showForm('signupForm');
    } else {
        // Warna default Login form dikhao
        showForm('loginForm');
    }
});