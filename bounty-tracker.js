// Bounty Tracker
// This script creates a live bounty counter that increases over time

function initBountyTracker() {
    // Get the bounty tracker container
    const bountyTrackerContainer = document.getElementById('bounty-tracker-container');
    if (!bountyTrackerContainer) return;
    
    // Initial bounty amount
    const initialBounty = 50000000;
    
    // Bounty increase rate (per second)
    const increaseRate = 100;
    
    // Start time
    const startTime = new Date().getTime();
    
    // Create the bounty tracker HTML
    bountyTrackerContainer.innerHTML = `
        <div class="bounty-tracker">
            <div class="bounty-header">
                <div class="bounty-title">LIVE BOUNTY TRACKER</div>
                <div class="bounty-status">🟢 ACTIVE</div>
            </div>
            <div class="bounty-amount" id="bounty-amount">$${initialBounty.toLocaleString()}</div>
            <div class="bounty-note">Interpol bounty increases every minute suspect remains at large.</div>
            <div class="bounty-progress">
                <div class="progress-bar" id="bounty-progress-bar"></div>
            </div>
        </div>
    `;
    
    // Get the bounty amount element
    const bountyAmountElement = document.getElementById('bounty-amount');
    
    // Get the progress bar element
    const progressBarElement = document.getElementById('bounty-progress-bar');
    
    // Update the bounty amount every second
    setInterval(() => {
        // Calculate elapsed seconds
        const elapsedSeconds = Math.floor((new Date().getTime() - startTime) / 1000);
        
        // Calculate current bounty
        const currentBounty = initialBounty + (increaseRate * elapsedSeconds);
        
        // Update the bounty amount display
        bountyAmountElement.textContent = `$${currentBounty.toLocaleString()}`;
        
        // Update progress bar (resets every minute)
        const progressPercentage = (elapsedSeconds % 60) / 60 * 100;
        progressBarElement.style.width = `${progressPercentage}%`;
        
        // Add pulse effect when bounty increases significantly
        if (elapsedSeconds % 10 === 0) {
            bountyAmountElement.classList.add('pulse');
            setTimeout(() => {
                bountyAmountElement.classList.remove('pulse');
            }, 1000);
        }
    }, 1000);
}