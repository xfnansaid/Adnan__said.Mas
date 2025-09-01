// Evidence Locker Gallery
// This script creates an interactive evidence gallery with modal popups

function initEvidenceGallery() {
    // Create the evidence gallery container if it doesn't exist
    let galleryContainer = document.getElementById('evidence-gallery-container');
    if (!galleryContainer) return;

    // Evidence items data
    const evidenceItems = [
        {
            id: 'evidence-1',
            tag: '#4587A',
            name: 'Seized Straw Hat',
            description: 'Symbol of Syndicate. Analysis indicates embedded microprocessor and AR display capabilities.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Straw+Hat+Evidence',
            dateSeized: '2025-03-15',
            location: 'Tokyo Anime Expo',
            notes: 'Subject was wearing this hat when spotted at convention. Hat contains hidden compartment with microSD card.'
        },
        {
            id: 'evidence-2',
            tag: '#4588B',
            name: 'Custom WANTED Posters',
            description: 'Self-made posters featuring suspect with 1.5 billion bounty. Contains embedded QR codes.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Wanted+Posters',
            dateSeized: '2025-02-10',
            location: 'Seoul Digital Plaza',
            notes: 'Posters were distributed at multiple conventions. QR codes link to encrypted channels.'
        },
        {
            id: 'evidence-3',
            tag: '#4590C',
            name: 'Hard Drive - "Bink\'s Sake"',
            description: '16TB drive containing malware designed to hijack public display systems.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Hard+Drive',
            dateSeized: '2025-01-22',
            location: 'Suspect\'s Apartment',
            notes: 'Password protected. Forensic analysis ongoing. Contains code named "Gear5_Override.exe".'
        },
        {
            id: 'evidence-4',
            tag: '#4591D',
            name: 'One Piece Tattoo Photo',
            description: 'Photograph of suspect\'s tattoo with embedded RFID chip.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Tattoo+Photo',
            dateSeized: '2025-02-28',
            location: 'Digital Evidence',
            notes: 'Tattoo contains RFID technology allowing access to restricted areas at conventions.'
        },
        {
            id: 'evidence-5',
            tag: '#4595E',
            name: 'Hacked Marineford Files',
            description: 'Recovered files showing plans to hijack digital billboards in 12 major cities.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Hacked+Files',
            dateSeized: '2025-03-05',
            location: 'Cyber Forensics Lab',
            notes: 'Files contain detailed schematics of billboard control systems and timing schedules.'
        }
    ];

    // Generate the gallery HTML
    let galleryHTML = '';
    evidenceItems.forEach(item => {
        galleryHTML += `
        <div class="evidence-item" data-id="${item.id}">
            <div class="evidence-tag">${item.tag}</div>
            <div class="evidence-image" style="background-image: url('${item.imageUrl}')"></div>
            <div class="evidence-name">${item.name}</div>
        </div>
        `;
    });

    // Add the gallery HTML to the container
    galleryContainer.innerHTML = galleryHTML;

    // Create modal container if it doesn't exist
    let modalContainer = document.getElementById('evidence-modal-container');
    if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = 'evidence-modal-container';
        document.body.appendChild(modalContainer);
    }

    // Add click event listeners to evidence items
    const items = document.querySelectorAll('.evidence-item');
    items.forEach(item => {
        item.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            const evidenceItem = evidenceItems.find(item => item.id === itemId);
            if (evidenceItem) {
                showEvidenceModal(evidenceItem, modalContainer);
            }
        });
    });
}

function showEvidenceModal(item, container) {
    // Create modal HTML
    const modalHTML = `
    <div class="evidence-modal">
        <div class="evidence-modal-content">
            <div class="evidence-modal-header">
                <div class="evidence-modal-tag">${item.tag}</div>
                <div class="evidence-modal-close">&times;</div>
            </div>
            <div class="evidence-modal-body">
                <div class="evidence-modal-image">
                    <img src="${item.imageUrl}" alt="${item.name}">
                </div>
                <div class="evidence-modal-details">
                    <h3>${item.name}</h3>
                    <div class="evidence-detail-item">
                        <span class="detail-label">Description:</span>
                        <span class="detail-value">${item.description}</span>
                    </div>
                    <div class="evidence-detail-item">
                        <span class="detail-label">Date Seized:</span>
                        <span class="detail-value">${item.dateSeized}</span>
                    </div>
                    <div class="evidence-detail-item">
                        <span class="detail-label">Location:</span>
                        <span class="detail-value">${item.location}</span>
                    </div>
                    <div class="evidence-detail-item">
                        <span class="detail-label">Forensic Notes:</span>
                        <span class="detail-value">${item.notes}</span>
                    </div>
                </div>
            </div>
            <div class="evidence-modal-footer">
                <div class="evidence-classification">INTERPOL CLASSIFIED EVIDENCE</div>
            </div>
        </div>
    </div>
    `;

    // Add modal to container
    container.innerHTML = modalHTML;
    container.style.display = 'flex';

    // Add close functionality
    const closeButton = container.querySelector('.evidence-modal-close');
    closeButton.addEventListener('click', function() {
        container.style.display = 'none';
    });

    // Close modal when clicking outside
    container.addEventListener('click', function(e) {
        if (e.target === container) {
            container.style.display = 'none';
        }
    });
}