// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the 360° image viewer
    initImageViewer();
    
    // Initialize the timeline slider
    initTimelineSlider();
    
    // Initialize the upload area
    initUploadArea();
    
    // Initialize form submission
    initFormSubmission();
    
    // Add glitch effects
    initGlitchEffects();
    
    // Add flickering effects to elements
    initFlickeringEffects();
});

// Function to initialize the 360° image viewer with PhotoSphere Viewer
// Comment out or remove the 360 viewer initialization
// function initImageViewer() {
//     // 360 viewer code
// }

// If the function is called elsewhere, comment that out too
// document.addEventListener('DOMContentLoaded', function() {
//     initImageViewer();
// });

// Function to initialize the timeline slider
function initTimelineSlider() {
    const slider = document.getElementById('timeline-slider');
    if (!slider) return;
    
    // Update the active marker when the slider changes
    slider.addEventListener('input', function() {
        const value = this.value;
        const markers = document.querySelectorAll('.timeline-marker');
        
        // Remove active class from all markers
        markers.forEach(marker => marker.classList.remove('active'));
        
        // Determine which marker should be active based on slider value
        if (value <= 20) {
            markers[0].classList.add('active');
        } else if (value <= 40) {
            markers[1].classList.add('active');
        } else if (value <= 60) {
            markers[2].classList.add('active');
        } else if (value <= 80) {
            markers[3].classList.add('active');
        } else {
            markers[4].classList.add('active');
        }
    });
}

// Function to initialize the upload area
function initUploadArea() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('tip-evidence');
    
    if (!uploadArea || !fileInput) return;
    
    // Open file dialog when clicking on the upload area
    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Handle drag and drop events
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function() {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            updateFileList(fileInput.files);
        }
    });
    
    // Update the file list when files are selected
    fileInput.addEventListener('change', function() {
        updateFileList(this.files);
    });
    
    // Function to update the file list display
    function updateFileList(files) {
        if (files.length === 0) return;
        
        let fileListHTML = '<div class="file-list">';
        for (let i = 0; i < files.length; i++) {
            fileListHTML += `<div class="file-item">${files[i].name}</div>`;
        }
        fileListHTML += '</div>';
        
        uploadArea.innerHTML = `
            <div class="upload-icon">✓</div>
            <div class="upload-text">${files.length} file(s) selected</div>
            ${fileListHTML}
        `;
    }
}

// Function to initialize form submission
function initFormSubmission() {
    const tipForm = document.getElementById('tip-form');
    
    if (!tipForm) return;
    
    tipForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const tipInfo = document.getElementById('tip-info').value;
        const tipLocation = document.getElementById('tip-location').value;
        const tipDate = document.getElementById('tip-date').value;
        
        // Validate form data
        if (!tipInfo) {
            alert('Please provide information about the suspect.');
            return;
        }
        
        // Simulate form submission with a success message
        const submitButton = tipForm.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Processing...';
        submitButton.disabled = true;
        
        // Simulate network delay
        setTimeout(function() {
            // Reset form
            tipForm.reset();
            
            // Show success message
            alert('Your tip has been submitted anonymously. Thank you for your cooperation.');
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Reset upload area
            const uploadArea = document.getElementById('upload-area');
            if (uploadArea) {
                uploadArea.innerHTML = `
                    <div class="upload-icon">+</div>
                    <div class="upload-text">Drag & drop files or click to upload</div>
                `;
            }
        }, 1500);
    });
}

// Function to add glitch effects to elements
function initGlitchEffects() {
    // Generate random DNA code
    const dnaCode = document.getElementById('dna-code');
    if (dnaCode) {
        const generateRandomHex = () => {
            const chars = '0123456789ABCDEF';
            let result = '0x';
            for (let i = 0; i < 32; i++) {
                result += chars[Math.floor(Math.random() * 16)];
            }
            return result;
        };
        
        // Update DNA code every 5 seconds
        setInterval(() => {
            dnaCode.textContent = generateRandomHex();
        }, 5000);
    }
}

// Function to add flickering effects to elements
function initFlickeringEffects() {
    // Add flickering effect to scan lines
    const scanLines = document.querySelectorAll('.scan-line');
    scanLines.forEach(line => {
        // Randomize animation duration slightly
        const duration = 1.5 + Math.random() * 1;
        line.style.animationDuration = `${duration}s`;
    });
    
    // Add flickering effect to certain text elements
    const flickerElements = document.querySelectorAll('.security-level, .warning');
    flickerElements.forEach(element => {
        // Randomize animation duration
        const duration = 2 + Math.random() * 3;
        element.style.animationDuration = `${duration}s`;
    });
}