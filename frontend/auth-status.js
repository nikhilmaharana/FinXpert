/**
 * Authentication status handler for FinXpert
 * Checks if user is logged in and updates UI accordingly
 */
document.addEventListener('DOMContentLoaded', function() {
    // Get the navigation elements
    const registerLink = document.querySelector('nav ul li a[href="register.html"]');
    const navUl = document.querySelector('nav ul');
    
    // Check if user is logged in (from localStorage)
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (user) {
        // User is logged in, hide register link and show profile
        if (registerLink && registerLink.parentElement) {
            registerLink.parentElement.style.display = 'none';
        }
        
        // Create user profile element
        const profileLi = document.createElement('li');
        profileLi.className = 'user-profile';
        
        // Create dropdown 
        const profileDiv = document.createElement('div');
        profileDiv.className = 'profile-dropdown';
        
        // Add user email/name display
        const userDisplay = document.createElement('span');
        userDisplay.className = 'user-display';
        userDisplay.innerHTML = `<span class="user-icon">👤</span> ${user.email}`;
        
        // Create dropdown content
        const dropdownContent = document.createElement('div');
        dropdownContent.className = 'dropdown-content';
        
        // Add profile and logout links
        dropdownContent.innerHTML = `
            <a href="profile.html">My Profile</a>
            <a href="#" id="logout-link">Logout</a>
        `;
        
        // Append all elements
        profileDiv.appendChild(userDisplay);
        profileDiv.appendChild(dropdownContent);
        profileLi.appendChild(profileDiv);
        
        // Add profile to navigation
        navUl.appendChild(profileLi);
        
        // Add logout functionality
        document.getElementById('logout-link').addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
});

// Function to handle logout
async function logout() {
    try {
        const response = await fetch('/auth/logout', {
            method: 'POST',
            credentials: 'include'
        });
        
        if (response.ok) {
            // Clear local storage
            localStorage.removeItem('user');
            
            // Redirect to home page
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Logout failed:', error);
    }
}
