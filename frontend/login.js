document.addEventListener('DOMContentLoaded', () => {
    console.log("Login Page Loaded");

    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // Check if user is already logged in
    checkAuthStatus();

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const userId = document.getElementById('userid').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!userId || !password) {
            showError('Please fill in all fields!');
            return;
        }

        try {
            // Show loading state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            // Send login request to API
            const response = await fetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ userid: userId, password: password }),
                credentials: 'include' // Include cookies for session management
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }

            // Store user in localStorage
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect to dashboard
            window.location.href = 'index.html';
        } catch (error) {
            showError(error.message || 'Login failed. Please try again.');
            
            // Reset button state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Login';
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
            // Not logged in, stay on login page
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
