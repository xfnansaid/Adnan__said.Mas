// Interpol Cyber Alert Feed
// This script creates a news ticker style alert feed at the bottom of the page

function initCyberAlertFeed() {
    // Get the cyber alert container
    const cyberAlertContainer = document.getElementById('cyber-alert-container');
    if (!cyberAlertContainer) return;
    
    // Alert messages data
    const alertMessages = [
        '⚠️ BREAKING: Digital Strawhat Cult Members Raid AnimeCon Tokyo ⚠️',
        '⚠️ Cyber Cell Deploys Agents to "SunnyHub" Forum ⚠️',
        '⚠️ Pirate King Worship Detected on Blockchain NFT Network ⚠️',
        '⚠️ Suspect Spotted Near Akihabara Electronics District ⚠️',
        '⚠️ VR Headset Shipment Intercepted in Seoul Contains Malicious Software ⚠️',
        '⚠️ Thousand Sunny Truthers Recruitment Up 300% Since Billboard Incident ⚠️',
        '⚠️ Interpol Issues Red Notice for "Zoro.exe" Associate ⚠️',
        '⚠️ Cryptocurrency Transactions Linked to Syndicate Operations ⚠️',
        '⚠️ Facial Recognition Alert: Suspect Using Luffy Cosplay as Disguise ⚠️',
        '⚠️ Digital Forensics Team Recovers Deleted "New World Order" Plans ⚠️'
    ];
    
    // Create the cyber alert HTML
    let alertHTML = `
        <div class="cyber-alert-feed">
            <div class="alert-header">
                <div class="alert-title">INTERPOL CYBER ALERT FEED</div>
                <div class="alert-status">LIVE UPDATES</div>
            </div>
            <div class="alert-ticker-container">
                <div class="alert-ticker" id="alert-ticker">
                    ${alertMessages.join(' | ')}
                </div>
            </div>
        </div>
    `;
    
    // Add the alert HTML to the container
    cyberAlertContainer.innerHTML = alertHTML;
    
    // Animate the ticker
    animateTicker();
    
    // Periodically highlight random alerts
    setInterval(highlightRandomAlert, 5000);
}

// Function to animate the ticker
function animateTicker() {
    const ticker = document.getElementById('alert-ticker');
    if (!ticker) return;
    
    // Calculate the width of the ticker content
    const tickerWidth = ticker.offsetWidth;
    const containerWidth = ticker.parentElement.offsetWidth;
    
    // Set the animation duration based on content length
    const duration = tickerWidth / 50; // Adjust speed as needed
    
    // Apply the animation
    ticker.style.animationDuration = `${duration}s`;
    ticker.style.animationName = 'ticker-scroll';
    ticker.style.animationTimingFunction = 'linear';
    ticker.style.animationIterationCount = 'infinite';
    
    // Clone the ticker content when it reaches the end
    ticker.addEventListener('animationiteration', () => {
        // Optionally shuffle or update alerts here
    });
}

// Function to highlight a random alert
function highlightRandomAlert() {
    const ticker = document.getElementById('alert-ticker');
    if (!ticker) return;
    
    // Get all alert messages
    const alertText = ticker.textContent;
    const alerts = alertText.split(' | ');
    
    // Select a random alert
    const randomIndex = Math.floor(Math.random() * alerts.length);
    
    // Create a temporary highlighted version
    const originalHTML = ticker.innerHTML;
    let newHTML = '';
    let currentIndex = 0;
    
    alerts.forEach((alert, index) => {
        if (index === randomIndex) {
            newHTML += `<span class="highlighted-alert">${alert}</span>`;
        } else {
            newHTML += alert;
        }
        
        if (index < alerts.length - 1) {
            newHTML += ' | ';
        }
    });
    
    ticker.innerHTML = newHTML;
    
    // Remove highlight after a short delay
    setTimeout(() => {
        ticker.innerHTML = originalHTML;
    }, 2000);
}