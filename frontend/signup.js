document.addEventListener('DOMContentLoaded', () => {
    console.log("Signup Page Loaded");

    const signupForm = document.getElementById('signupForm');
    const errorMessage = document.getElementById('errorMessage');

    // Check if user is already logged in
    checkAuthStatus();

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const userId = document.getElementById('userid').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!fullname || !email || !userId || !password) {
            showError('Please fill in all fields!');
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('Please enter a valid email address');
            return;
        }

        // Password strength (minimum 6 characters)
        if (password.length < 6) {
            showError('Password must be at least 6 characters long');
            return;
        }

        try {
            // Show loading state
            const submitBtn = signupForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Creating account...';
            submitBtn.disabled = true;

            // Send signup request to API
            const response = await fetch('/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    fullname: fullname,
                    email: email,
                    userid: userId,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Signup failed');
            }

            // Show success message
            alert('Account created successfully! Please login.');
            
            // Redirect to login page
            window.location.href = 'login.html';
        } catch (error) {
            showError(error.message || 'Signup failed. Please try again.');
            
            // Reset button state
            const submitBtn = signupForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Sign Up';
            submitBtn.disabled = false;
        }
    });

    // Check if user is already authenticated
    async function checkAuthStatus() {
        try {
            const response = await fetch('/auth/user', {
                method: 'GET',
                credentials: 'include' // Include cookies for session
            });

            if (response.ok) {
                // User is already logged in, redirect to dashboard
                window.location.href = 'index.html';
            }
        } catch (error) {
            // Not logged in, stay on signup page
            console.log('Not authenticated:', error);
        }
    }

    // Helper function to show error messages
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        
        // Automatically hide error after 5 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }
});
