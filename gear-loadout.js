// Suspect Gear Loadout
// This script creates a blueprint-style diagram of items seized from the suspect

function initGearLoadout() {
    // Get the gear loadout container
    const gearLoadoutContainer = document.getElementById('gear-loadout-container');
    if (!gearLoadoutContainer) return;
    
    // Gear items data
    const gearItems = [
        {
            id: 'gear-1',
            name: 'VR Headset',
            description: 'Modified with "Haki Simulation" software. Capable of projecting hallucinations to nearby devices.',
            image: 'https://via.placeholder.com/150?text=VR+Headset',
            notes: 'Evidence #4601G - Primary tool used for mass AR filter deployment.'
        },
        {
            id: 'gear-2',
            name: 'Custom Keyboard',
            description: 'Missing keycaps except those needed to type "Gomu Gomu no". Fingerprint analysis confirms suspect use.',
            image: 'https://via.placeholder.com/150?text=Keyboard',
            notes: 'Evidence #4602H - Used for coding malware and communication with syndicate.'
        },
        {
            id: 'gear-3',
            name: 'AI Luffy Companion',
            description: 'Custom AI program running 24/7 on suspect\'s devices. Trained on all One Piece content.',
            image: 'https://via.placeholder.com/150?text=AI+Companion',
            notes: 'Evidence #4603I - Provides suspect with "guidance" and "instructions" from fictional character.'
        },
        {
            id: 'gear-4',
            name: 'Den Den Mushi Clone App',
            description: 'Illegal communication software mimicking fictional snail-based transponders from One Piece.',
            image: 'https://via.placeholder.com/150?text=Den+Den+Mushi',
            notes: 'Evidence #4604J - Used for secure communications with syndicate members.'
        },
        {
            id: 'gear-5',
            name: 'Poneglyph Decoder',
            description: 'Device claiming to translate "ancient text" but actually used for encrypting messages.',
            image: 'https://via.placeholder.com/150?text=Decoder',
            notes: 'Evidence #4605K - Encryption tool disguised as fictional artifact.'
        }
    ];
    
    // Create the gear loadout HTML
    let gearHTML = `
        <div class="gear-loadout">
            <div class="gear-header">
                <h3>SUSPECT GEAR LOADOUT</h3>
                <div class="gear-subtitle">Items Seized During Arrest Operation</div>
            </div>
            <div class="gear-blueprint">
                <div class="blueprint-grid">
    `;
    
    // Add gear items to the HTML
    gearItems.forEach(item => {
        gearHTML += `
            <div class="gear-item" data-id="${item.id}">
                <div class="gear-image-container">
                    <img src="${item.image}" alt="${item.name}" class="gear-image">
                    <div class="gear-tag">${item.notes.split(' - ')[0]}</div>
                </div>
                <div class="gear-details">
                    <h4 class="gear-name">${item.name}</h4>
                    <div class="gear-description">${item.description}</div>
                    <div class="gear-notes">${item.notes.split(' - ')[1]}</div>
                </div>
                <svg class="blueprint-connector" width="50" height="50">
                    <line x1="0" y1="25" x2="50" y2="25" stroke="#00FFF7" stroke-width="1" stroke-dasharray="5,5" />
                </svg>
            </div>
        `;
    });
    
    gearHTML += `
                </div>
                <div class="blueprint-watermark">INTERPOL EVIDENCE ANALYSIS</div>
            </div>
            <div class="gear-footer">
                <div class="gear-classification">CLASSIFIED INFORMATION - LEVEL ALPHA</div>
            </div>
        </div>
    `;
    
    // Add the gear HTML to the container
    gearLoadoutContainer.innerHTML = gearHTML;
    
    // Add hover effects and interactions
    const gearItems = document.querySelectorAll('.gear-item');
    gearItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.classList.add('active');
            animateBlueprint(this);
        });
        
        item.addEventListener('mouseleave', function() {
            this.classList.remove('active');
        });
    });
}

// Function to animate blueprint elements
function animateBlueprint(item) {
    // Add scan line effect
    const scanLine = document.createElement('div');
    scanLine.classList.add('blueprint-scan-line');
    item.appendChild(scanLine);
    
    // Remove scan line after animation completes
    setTimeout(() => {
        item.removeChild(scanLine);
    }, 1000);
    
    // Animate connector lines
    const connector = item.querySelector('.blueprint-connector line');
    if (connector) {
        connector.style.strokeDashoffset = '10';
        setTimeout(() => {
            connector.style.strokeDashoffset = '0';
        }, 500);
    }
}