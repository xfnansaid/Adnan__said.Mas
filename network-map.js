// Suspect Network Map
// This script creates an interactive network map of suspect's associates

function initNetworkMap() {
    // Get the network map container
    const networkMapContainer = document.getElementById('network-map-container');
    if (!networkMapContainer) return;
    
    // Network data - associates and their connections
    const networkData = {
        nodes: [
            {
                id: 'main',
                name: 'Luffy D. Addict',
                role: 'Syndicate Leader',
                threat: 'Extreme',
                image: 'https://via.placeholder.com/100?text=Luffy',
                description: 'Primary suspect. Self-proclaimed "Pirate King". Mastermind behind global operations.'
            },
            {
                id: 'zoro',
                name: 'Zoro.exe',
                role: 'Weapons Smuggler',
                threat: 'High',
                image: 'https://via.placeholder.com/100?text=Zoro',
                description: 'Weapons specialist from South Blue. Known for triple-monitor hacking setup.'
            },
            {
                id: 'nami',
                name: 'Nami_Storm',
                role: 'Cyber Theft Mastermind',
                threat: 'High',
                image: 'https://via.placeholder.com/100?text=Nami',
                description: 'Financial systems expert. Responsible for cryptocurrency operations.'
            },
            {
                id: 'usopp',
                name: 'SniperKing89',
                role: 'Deep Web Sharpshooter',
                threat: 'Medium',
                image: 'https://via.placeholder.com/100?text=Usopp',
                description: 'Social engineering specialist. Creates convincing digital forgeries.'
            },
            {
                id: 'sanji',
                name: 'BlackLeg_Cook',
                role: 'Logistics Coordinator',
                threat: 'Medium',
                image: 'https://via.placeholder.com/100?text=Sanji',
                description: 'Handles physical operations and supply chains for the syndicate.'
            },
            {
                id: 'chopper',
                name: 'TonyTony_MD',
                role: 'Medical Data Thief',
                threat: 'Low',
                image: 'https://via.placeholder.com/100?text=Chopper',
                description: 'Specializes in medical record theft and pharmaceutical black market.'
            }
        ],
        links: [
            { source: 'main', target: 'zoro', strength: 'Strong' },
            { source: 'main', target: 'nami', strength: 'Strong' },
            { source: 'main', target: 'usopp', strength: 'Medium' },
            { source: 'main', target: 'sanji', strength: 'Strong' },
            { source: 'main', target: 'chopper', strength: 'Medium' },
            { source: 'zoro', target: 'nami', strength: 'Medium' },
            { source: 'nami', target: 'usopp', strength: 'Medium' },
            { source: 'usopp', target: 'chopper', strength: 'Weak' },
            { source: 'sanji', target: 'nami', strength: 'Medium' },
            { source: 'zoro', target: 'sanji', strength: 'Strong' }
        ]
    };
    
    // Create the network map HTML structure
    let networkHTML = `
        <div class="network-map">
            <div class="network-header">
                <h3>Suspect Network Analysis</h3>
                <div class="network-controls">
                    <button id="network-zoom-in">+</button>
                    <button id="network-zoom-out">-</button>
                    <button id="network-reset">Reset</button>
                </div>
            </div>
            <div class="network-visualization" id="network-visualization">
                <div class="network-nodes">
    `;
    
    // Add nodes to the HTML
    networkData.nodes.forEach(node => {
        const isMain = node.id === 'main';
        networkHTML += `
            <div class="network-node ${isMain ? 'main-node' : ''}" data-id="${node.id}" style="${getNodePosition(node.id)}">
                <div class="node-image" style="background-image: url('${node.image}')"></div>
                <div class="node-name">${node.name}</div>
                <div class="node-role">${node.role}</div>
                <div class="node-threat threat-${node.threat.toLowerCase()}">${node.threat}</div>
            </div>
        `;
    });
    
    networkHTML += `
                </div>
                <div class="network-links" id="network-links">
    `;
    
    // Add links to the HTML
    networkData.links.forEach((link, index) => {
        networkHTML += `
            <svg class="network-link link-${link.strength.toLowerCase()}" data-source="${link.source}" data-target="${link.target}" id="link-${index}">
                <path d="" />
            </svg>
        `;
    });
    
    networkHTML += `
                </div>
            </div>
            <div class="network-details" id="network-details">
                <div class="details-header">Select a network member to view details</div>
                <div class="details-content"></div>
            </div>
        </div>
    `;
    
    // Add the network HTML to the container
    networkMapContainer.innerHTML = networkHTML;
    
    // Initialize the network visualization
    setTimeout(() => {
        updateNetworkLinks();
        addNetworkInteractivity();
    }, 100);
}

// Helper function to get node positions
function getNodePosition(nodeId) {
    // Predefined positions for each node
    const positions = {
        'main': 'top: 50%; left: 50%; transform: translate(-50%, -50%);',
        'zoro': 'top: 30%; left: 25%;',
        'nami': 'top: 30%; left: 75%;',
        'usopp': 'top: 70%; left: 25%;',
        'sanji': 'top: 70%; left: 75%;',
        'chopper': 'top: 50%; left: 85%;'
    };
    
    return positions[nodeId] || 'top: 50%; left: 50%;';
}

// Function to update network link paths
function updateNetworkLinks() {
    const links = document.querySelectorAll('.network-link');
    
    links.forEach(link => {
        const sourceId = link.getAttribute('data-source');
        const targetId = link.getAttribute('data-target');
        
        const sourceNode = document.querySelector(`.network-node[data-id="${sourceId}"]`);
        const targetNode = document.querySelector(`.network-node[data-id="${targetId}"]`);
        
        if (sourceNode && targetNode) {
            const sourceRect = sourceNode.getBoundingClientRect();
            const targetRect = targetNode.getBoundingClientRect();
            const linksContainer = document.getElementById('network-links');
            const containerRect = linksContainer.getBoundingClientRect();
            
            const sourceX = sourceRect.left + sourceRect.width / 2 - containerRect.left;
            const sourceY = sourceRect.top + sourceRect.height / 2 - containerRect.top;
            const targetX = targetRect.left + targetRect.width / 2 - containerRect.left;
            const targetY = targetRect.top + targetRect.height / 2 - containerRect.top;
            
            const path = link.querySelector('path');
            path.setAttribute('d', `M${sourceX},${sourceY} C${sourceX},${(sourceY + targetY) / 2} ${targetX},${(sourceY + targetY) / 2} ${targetX},${targetY}`);
        }
    });
}

// Function to add interactivity to the network map
function addNetworkInteractivity() {
    // Node click event for showing details
    const nodes = document.querySelectorAll('.network-node');
    const detailsContainer = document.getElementById('network-details');
    
    nodes.forEach(node => {
        node.addEventListener('click', function() {
            // Remove active class from all nodes
            nodes.forEach(n => n.classList.remove('active'));
            
            // Add active class to clicked node
            this.classList.add('active');
            
            // Get node data
            const nodeId = this.getAttribute('data-id');
            const networkData = getNetworkData();
            const nodeData = networkData.nodes.find(n => n.id === nodeId);
            
            // Update details panel
            if (nodeData) {
                detailsContainer.innerHTML = `
                    <div class="details-header">${nodeData.name}</div>
                    <div class="details-content">
                        <div class="details-image" style="background-image: url('${nodeData.image}')"></div>
                        <div class="details-info">
                            <div class="details-item">
                                <span class="details-label">Role:</span>
                                <span class="details-value">${nodeData.role}</span>
                            </div>
                            <div class="details-item">
                                <span class="details-label">Threat Level:</span>
                                <span class="details-value threat-${nodeData.threat.toLowerCase()}">${nodeData.threat}</span>
                            </div>
                            <div class="details-item">
                                <span class="details-label">Description:</span>
                                <span class="details-value">${nodeData.description}</span>
                            </div>
                        </div>
                    </div>
                `;
            }
            
            // Highlight connected links
            const links = document.querySelectorAll('.network-link');
            links.forEach(link => {
                const source = link.getAttribute('data-source');
                const target = link.getAttribute('data-target');
                
                if (source === nodeId || target === nodeId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        });
    });
    
    // Zoom controls
    const zoomInButton = document.getElementById('network-zoom-in');
    const zoomOutButton = document.getElementById('network-zoom-out');
    const resetButton = document.getElementById('network-reset');
    const visualization = document.getElementById('network-visualization');
    
    let scale = 1;
    
    if (zoomInButton) {
        zoomInButton.addEventListener('click', () => {
            scale += 0.1;
            visualization.style.transform = `scale(${scale})`;
            updateNetworkLinks();
        });
    }
    
    if (zoomOutButton) {
        zoomOutButton.addEventListener('click', () => {
            scale = Math.max(0.5, scale - 0.1);
            visualization.style.transform = `scale(${scale})`;
            updateNetworkLinks();
        });
    }
    
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            scale = 1;
            visualization.style.transform = 'scale(1)';
            updateNetworkLinks();
            
            // Reset node selection
            nodes.forEach(n => n.classList.remove('active'));
            const links = document.querySelectorAll('.network-link');
            links.forEach(link => link.classList.remove('active'));
            
            // Reset details panel
            detailsContainer.innerHTML = `
                <div class="details-header">Select a network member to view details</div>
                <div class="details-content"></div>
            `;
        });
    }
    
    // Window resize event for updating links
    window.addEventListener('resize', updateNetworkLinks);
}

// Helper function to get network data
function getNetworkData() {
    return {
        nodes: [
            {
                id: 'main',
                name: 'Luffy D. Addict',
                role: 'Syndicate Leader',
                threat: 'Extreme',
                image: 'https://via.placeholder.com/100?text=Luffy',
                description: 'Primary suspect. Self-proclaimed "Pirate King". Mastermind behind global operations.'
            },
            {
                id: 'zoro',
                name: 'Zoro.exe',
                role: 'Weapons Smuggler',
                threat: 'High',
                image: 'https://via.placeholder.com/100?text=Zoro',
                description: 'Weapons specialist from South Blue. Known for triple-monitor hacking setup.'
            },
            {
                id: 'nami',
                name: 'Nami_Storm',
                role: 'Cyber Theft Mastermind',
                threat: 'High',
                image: 'https://via.placeholder.com/100?text=Nami',
                description: 'Financial systems expert. Responsible for cryptocurrency operations.'
            },
            {
                id: 'usopp',
                name: 'SniperKing89',
                role: 'Deep Web Sharpshooter',
                threat: 'Medium',
                image: 'https://via.placeholder.com/100?text=Usopp',
                description: 'Social engineering specialist. Creates convincing digital forgeries.'
            },
            {
                id: 'sanji',
                name: 'BlackLeg_Cook',
                role: 'Logistics Coordinator',
                threat: 'Medium',
                image: 'https://via.placeholder.com/100?text=Sanji',
                description: 'Handles physical operations and supply chains for the syndicate.'
            },
            {
                id: 'chopper',
                name: 'TonyTony_MD',
                role: 'Medical Data Thief',
                threat: 'Low',
                image: 'https://via.placeholder.com/100?text=Chopper',
                description: 'Specializes in medical record theft and pharmaceutical black market.'
            }
        ],
        links: [
            { source: 'main', target: 'zoro', strength: 'Strong' },
            { source: 'main', target: 'nami', strength: 'Strong' },
            { source: 'main', target: 'usopp', strength: 'Medium' },
            { source: 'main', target: 'sanji', strength: 'Strong' },
            { source: 'main', target: 'chopper', strength: 'Medium' },
            { source: 'zoro', target: 'nami', strength: 'Medium' },
            { source: 'nami', target: 'usopp', strength: 'Medium' },
            { source: 'usopp', target: 'chopper', strength: 'Weak' },
            { source: 'sanji', target: 'nami', strength: 'Medium' },
            { source: 'zoro', target: 'sanji', strength: 'Strong' }
        ]
    };
}