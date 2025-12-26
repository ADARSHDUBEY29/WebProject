// This file contains the JavaScript logic for the index.html page, focusing on security and navigation.

// --- 1. Authentication Guard (CRITICAL) ---
document.addEventListener('DOMContentLoaded', () => {
    // Check if the user is logged in (using sessionStorage as a simulation)
    // If not logged in, redirect to the login page immediately.
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
        console.log("User not logged in. Redirecting to login.html...");
        window.location.href = 'login.html';
        return; // Stop execution
    }
    
    // If the user is authenticated, log and proceed with UI initialization
    console.log("User authenticated. Loading index page content.");


    // --- 2. Mobile Menu Toggle Logic ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            // Toggles the 'hidden' class for responsive navigation on small screens
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- 3. Simple Search Simulation ---
    // Adds basic interactivity when the user presses Enter in the search bar.
    document.querySelectorAll('input[type="text"][placeholder*="Search"]').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault(); 
                
                console.log('Searching for: ' + this.value);
                
                // Simulate a temporary message display inside the search bar
                const searchBox = this;
                const originalPlaceholder = searchBox.placeholder;
                
                searchBox.placeholder = `Searching for "${searchBox.value}"...`;
                searchBox.value = '';

                setTimeout(() => {
                    searchBox.placeholder = originalPlaceholder;
                }, 1500);
            }
        });
    });
});
// This section is inside the <script> tags of your login.html file
document.addEventListener('DOMContentLoaded', () => {
    // ... (other setup code) ...
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get the password the user typed in
        const password = document.getElementById('password').value;
        
        // This is where the fixed password check happens:
        if (password === 'admin') { 
            // If the typed password equals the string 'admin', login succeeds.
            sessionStorage.setItem('isLoggedIn', 'true');
            // ... (rest of the success logic) ...
        } else {
            // Login fails
            // ... (rest of the failure logic) ...
        }
    });
});