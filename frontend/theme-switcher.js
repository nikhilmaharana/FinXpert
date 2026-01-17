/**
 * Theme switcher for FinXpert
 * Toggles between light and dark mode
 */
document.addEventListener('DOMContentLoaded', function() {
    // Get the theme toggle input and the theme preference
    const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Set initial theme
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        // Check toggle if user prefers dark mode
        if (currentTheme === 'dark') {
            toggleSwitch.checked = true;
        }
    }

    // Function to switch theme
    function switchTheme(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            
            // Animate theme change
            document.body.classList.add('theme-transition');
            setTimeout(() => {
                document.body.classList.remove('theme-transition');
            }, 1000);
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            
            // Animate theme change
            document.body.classList.add('theme-transition');
            setTimeout(() => {
                document.body.classList.remove('theme-transition');
            }, 1000);
        }    
    }

    // Event listener for theme toggle
    toggleSwitch.addEventListener('change', switchTheme, false);
    
    // Check system preferences for dark mode
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Update based on system preference if not manually set
    if (!localStorage.getItem('theme')) {
        if (prefersDarkScheme.matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
            toggleSwitch.checked = true;
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            toggleSwitch.checked = false;
        }
    }
});
