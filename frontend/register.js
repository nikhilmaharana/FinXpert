document.addEventListener('DOMContentLoaded', () => {
    console.log("Welcome to the Register Page!");

    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    loginBtn.addEventListener('click', () => {
        window.location.href = 'login.html';
    });

    signupBtn.addEventListener('click', () => {
        window.location.href = 'signup.html';
    });
});
