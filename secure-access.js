// Secure Access Prompt
// This script creates a fake security gateway before entering the page

function initSecureAccess() {
    // Check if the user has already been granted access in this session
    if (sessionStorage.getItem('accessGranted')) {
        return;
    }
    
    // Create the secure access HTML
    const secureAccessHTML = `
        <div class="secure-access" id="secure-access">
            <div class="access-prompt">
                <div class="access-logo">INTERPOL CYBER CELL</div>
                <div class="access-title">Interpol Clearance Level Required</div>
                <div class="access-form">
                    <input type="password" class="access-input" id="access-code" placeholder="Enter Agent Code" autocomplete="off">
                    <button class="access-button" id="access-submit">Verify Credentials</button>
                </div>
                <div class="access-warning">UNAUTHORIZED ACCESS IS PUNISHABLE UNDER INTERNATIONAL LAW</div>
                <div class="access-granted" id="access-granted">ACCESS GRANTED</div>
                <div class="access-loading" id="access-loading">
                    <div class="loading-bar" id="loading-bar"></div>
                </div>
                <div class="access-denied" id="access-denied">ACCESS DENIED</div>
            </div>
        </div>
    `;
    
    // Create a container for the secure access prompt
    const secureAccessContainer = document.createElement('div');
    secureAccessContainer.innerHTML = secureAccessHTML;
    document.body.appendChild(secureAccessContainer.firstElementChild);
    
    // Get elements
    const accessForm = document.getElementById('access-submit');
    const accessCode = document.getElementById('access-code');
    const accessGranted = document.getElementById('access-granted');
    const accessLoading = document.getElementById('access-loading');
    const loadingBar = document.getElementById('loading-bar');
    const accessDenied = document.getElementById('access-denied');
    const secureAccess = document.getElementById('secure-access');
    
    // Add event listener to the form
    accessForm.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Show loading animation
        accessLoading.style.display = 'block';
        loadingBar.style.width = '0%';
        
        // Simulate loading
        setTimeout(() => {
            loadingBar.style.width = '100%';
        }, 100);
        
        // Simulate verification process
        setTimeout(() => {
            // Check if the entered code is correct (3322)
            if (accessCode.value === '3322') {
                // Grant access only if the correct code is entered
                accessLoading.style.display = 'none';
                accessGranted.style.display = 'block';
                
                // Add glitch effect
                document.body.classList.add('glitch');
                
                // Store access granted in session storage
                sessionStorage.setItem('accessGranted', 'true');
                
                // Remove the secure access prompt after a delay
                setTimeout(() => {
                    secureAccess.style.opacity = '0';
                    setTimeout(() => {
                        document.body.removeChild(secureAccess);
                        document.body.classList.remove('glitch');
                    }, 500);
                }, 1500);
            } else {
                // Show access denied message if incorrect code
                accessLoading.style.display = 'none';
                accessDenied.style.display = 'block';
                
                // Reset after a delay
                setTimeout(() => {
                    accessDenied.style.display = 'none';
                    accessCode.value = '';
                    accessCode.focus();
                }, 2000);
            }
        }, 2000);
    });
    
    // Add event listener for Enter key
    accessCode.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            accessForm.click();
        }
    });
    
    // Focus on the input field
    setTimeout(() => {
        accessCode.focus();
    }, 500);
}