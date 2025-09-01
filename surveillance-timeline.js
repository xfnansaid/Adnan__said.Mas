// Surveillance Timeline and CCTV Footage Player
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the surveillance timeline when the DOM is fully loaded
    if (typeof initSurveillanceTimeline === 'function') {
        initSurveillanceTimeline();
    }
});

/**
 * Initialize the surveillance timeline and CCTV footage player
 */
function initSurveillanceTimeline() {
    console.log('Initializing surveillance timeline and CCTV footage player');
    
    // Surveillance timeline data - timestamps, locations, and video sources
    const surveillanceData = [
        {
            id: 1,
            timestamp: '2025-03-28 09:14:22',
            location: 'Tokyo Central Station',
            description: 'Suspect spotted entering the station with a black backpack',
            videoSource: 'img/fingerprint.mp4', // Using existing video file
            thumbnail: 'img/eyeris.jpg' // Using existing image as thumbnail
        },
        {
            id: 2,
            timestamp: '2025-03-28 14:37:05',
            location: 'Akihabara Electronics District',
            description: 'Suspect purchasing electronic components from multiple vendors',
            videoSource: 'img/fingerprint.mp4', // Using existing video file
            thumbnail: 'img/7366.jpg' // Using existing image as thumbnail
        },
        {
            id: 3,
            timestamp: '2025-03-29 02:12:53',
            location: 'Yokohama Port',
            description: 'Suspect meeting with unidentified individuals near cargo containers',
            videoSource: 'img/fingerprint.mp4', // Using existing video file
            thumbnail: 'img/eyeris.jpg' // Using existing image as thumbnail
        },
        {
            id: 4,
            timestamp: '2025-03-30 19:45:11',
            location: 'Narita International Airport',
            description: 'Suspect departing on flight to Singapore',
            videoSource: 'img/fingerprint.mp4', // Using existing video file
            thumbnail: 'img/7366.jpg' // Using existing image as thumbnail
        },
        {
            id: 5,
            timestamp: '2025-03-31 22:08:37',
            location: 'Singapore Marina Bay',
            description: 'Suspect meeting with known cyber criminal associates',
            videoSource: 'img/fingerprint.mp4', // Using existing video file
            thumbnail: 'img/eyeris.jpg' // Using existing image as thumbnail
        }
    ];
    
    // Get the container element
    const container = document.getElementById('surveillance-container');
    if (!container) {
        console.error('Surveillance container not found');
        return;
    }
    
    // Create the timeline element
    const timelineElement = document.createElement('div');
    timelineElement.className = 'surveillance-timeline';
    
    // Create the timeline header
    const timelineHeader = document.createElement('div');
    timelineHeader.className = 'timeline-header';
    timelineHeader.innerHTML = `
        <h3>Surveillance Timeline</h3>
        <div class="timeline-filter">
            <select id="location-filter">
                <option value="all">All Locations</option>
                ${[...new Set(surveillanceData.map(item => item.location))]
                    .map(location => `<option value="${location}">${location}</option>`)
                    .join('')}
            </select>
        </div>
    `;
    timelineElement.appendChild(timelineHeader);
    
    // Create the timeline events container
    const timelineEvents = document.createElement('div');
    timelineEvents.className = 'timeline-events';
    
    // Add timeline events
    surveillanceData.forEach(event => {
        const eventElement = document.createElement('div');
        eventElement.className = 'timeline-event';
        eventElement.dataset.id = event.id;
        eventElement.dataset.location = event.location;
        
        // Format the timestamp
        const date = new Date(event.timestamp);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        const formattedTime = date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: false
        });
        
        eventElement.innerHTML = `
            <div class="event-thumbnail">
                <img src="${event.thumbnail}" alt="Surveillance thumbnail">
            </div>
            <div class="event-details">
                <div class="event-timestamp">${formattedDate} ${formattedTime}</div>
                <div class="event-location">${event.location}</div>
                <div class="event-description">${event.description}</div>
            </div>
        `;
        
        // Add click event to show the video
        eventElement.addEventListener('click', () => {
            showVideo(event);
            
            // Mark this event as active
            document.querySelectorAll('.timeline-event').forEach(el => {
                el.classList.remove('active');
            });
            eventElement.classList.add('active');
        });
        
        timelineEvents.appendChild(eventElement);
    });
    
    timelineElement.appendChild(timelineEvents);
    
    // Create the video player element
    const videoPlayerElement = document.createElement('div');
    videoPlayerElement.className = 'cctv-player';
    videoPlayerElement.innerHTML = `
        <h3>CCTV Footage</h3>
        <div class="video-container">
            <div class="video-placeholder">Select a timeline event to view footage</div>
            <video id="cctv-video" controls>
                <source src="" type="video/mp4">
                Your browser does not support the video tag.
            </video>
            <div class="video-overlay">
                <div class="recording-indicator">REC</div>
                <div class="timestamp-overlay" id="video-timestamp"></div>
                <div class="location-overlay" id="video-location"></div>
            </div>
        </div>
        <div class="video-controls">
            <div class="control-button" id="enhance-button">ENHANCE</div>
            <div class="control-button" id="analyze-button">ANALYZE</div>
            <div class="control-button" id="export-button">EXPORT</div>
        </div>
    `;
    
    // Add the elements to the container
    container.appendChild(timelineElement);
    container.appendChild(videoPlayerElement);
    
    // Initialize the location filter
    const locationFilter = document.getElementById('location-filter');
    if (locationFilter) {
        locationFilter.addEventListener('change', function() {
            const selectedLocation = this.value;
            
            document.querySelectorAll('.timeline-event').forEach(eventElement => {
                if (selectedLocation === 'all' || eventElement.dataset.location === selectedLocation) {
                    eventElement.style.display = 'flex';
                } else {
                    eventElement.style.display = 'none';
                }
            });
        });
    }
    
    // Initialize the control buttons
    document.getElementById('enhance-button')?.addEventListener('click', enhanceVideo);
    document.getElementById('analyze-button')?.addEventListener('click', analyzeVideo);
    document.getElementById('export-button')?.addEventListener('click', exportVideo);
    
    // Show the first video by default
    if (surveillanceData.length > 0) {
        showVideo(surveillanceData[0]);
        document.querySelector('.timeline-event')?.classList.add('active');
    }
}

/**
 * Show the selected video in the player
 * @param {Object} event - The surveillance event data
 */
function showVideo(event) {
    const videoElement = document.getElementById('cctv-video');
    const videoPlaceholder = document.querySelector('.video-placeholder');
    const timestampOverlay = document.getElementById('video-timestamp');
    const locationOverlay = document.getElementById('video-location');
    
    if (videoElement && event.videoSource) {
        // Update the video source
        videoElement.querySelector('source').src = event.videoSource;
        videoElement.load();
        videoElement.play();
        
        // Hide the placeholder and show the video
        if (videoPlaceholder) {
            videoPlaceholder.style.display = 'none';
        }
        videoElement.style.display = 'block';
        
        // Update the overlay information
        if (timestampOverlay) {
            timestampOverlay.textContent = event.timestamp;
        }
        
        if (locationOverlay) {
            locationOverlay.textContent = event.location;
        }
    }
}

/**
 * Simulate enhancing the video (for UI effect only)
 */
function enhanceVideo() {
    const videoElement = document.getElementById('cctv-video');
    if (!videoElement) return;
    
    // Add a temporary class for visual effect
    videoElement.classList.add('enhancing');
    
    // Show a processing message
    const processingMessage = document.createElement('div');
    processingMessage.className = 'processing-message';
    processingMessage.textContent = 'ENHANCING VIDEO...';
    videoElement.parentNode.appendChild(processingMessage);
    
    // Remove the effect after a delay
    setTimeout(() => {
        videoElement.classList.remove('enhancing');
        processingMessage.textContent = 'ENHANCEMENT COMPLETE';
        
        setTimeout(() => {
            processingMessage.remove();
        }, 1500);
    }, 2000);
}

/**
 * Simulate analyzing the video (for UI effect only)
 */
function analyzeVideo() {
    const videoContainer = document.querySelector('.video-container');
    if (!videoContainer) return;
    
    // Create analysis overlay
    const analysisOverlay = document.createElement('div');
    analysisOverlay.className = 'analysis-overlay';
    analysisOverlay.innerHTML = `
        <div class="analysis-grid"></div>
        <div class="analysis-text">
            <div>FACIAL RECOGNITION: SCANNING...</div>
            <div>GAIT ANALYSIS: IN PROGRESS...</div>
            <div>OBJECT DETECTION: RUNNING...</div>
        </div>
    `;
    
    videoContainer.appendChild(analysisOverlay);
    
    // Remove the overlay after a delay
    setTimeout(() => {
        analysisOverlay.innerHTML = `
            <div class="analysis-grid"></div>
            <div class="analysis-text">
                <div>FACIAL RECOGNITION: MATCH CONFIRMED (98.7%)</div>
                <div>GAIT ANALYSIS: MATCH CONFIRMED (95.2%)</div>
                <div>OBJECT DETECTION: SUSPICIOUS ITEM IDENTIFIED</div>
            </div>
        `;
        
        setTimeout(() => {
            analysisOverlay.remove();
        }, 2000);
    }, 3000);
}

/**
 * Simulate exporting the video (for UI effect only)
 */
function exportVideo() {
    // Create a notification element
    const notification = document.createElement('div');
    notification.className = 'export-notification';
    notification.textContent = 'EXPORTING FOOTAGE TO SECURE SERVER...';
    
    document.body.appendChild(notification);
    
    // Update the notification after a delay
    setTimeout(() => {
        notification.textContent = 'FOOTAGE EXPORTED SUCCESSFULLY';
        
        // Remove the notification after another delay
        setTimeout(() => {
            notification.remove();
        }, 1500);
    }, 2000);
}