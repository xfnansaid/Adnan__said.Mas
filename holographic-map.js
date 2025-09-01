// Holographic Map with Movement Trail
document.addEventListener('DOMContentLoaded', function() {
    initHolographicMap();
});

function initHolographicMap() {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;
    
    // Clear any existing content
    mapContainer.innerHTML = '';
    
    // Create the map canvas
    const mapCanvas = document.createElement('canvas');
    mapCanvas.id = 'holographic-map-canvas';
    mapCanvas.width = mapContainer.clientWidth;
    mapCanvas.height = 300; // Fixed height for the map
    mapContainer.appendChild(mapCanvas);
    
    // Get the canvas context
    const ctx = mapCanvas.getContext('2d');
    
    // Map settings
    const settings = {
        gridSize: 30,
        gridColor: 'rgba(0, 255, 247, 0.2)',
        backgroundColor: 'rgba(12, 15, 28, 0.7)',
        trailColor: 'rgba(255, 0, 77, 0.8)',
        trailGlowColor: 'rgba(255, 0, 77, 0.4)',
        trailWidth: 3,
        glowRadius: 10,
        animationSpeed: 0.5,
        pulseSpeed: 0.02
    };
    
    // Movement trail coordinates (representing suspect's path)
    const trailPoints = [
        { x: 50, y: 250 },  // Starting point
        { x: 100, y: 200 },
        { x: 150, y: 220 },
        { x: 200, y: 180 },
        { x: 250, y: 150 },
        { x: 300, y: 170 },
        { x: 350, y: 130 },
        { x: 400, y: 100 },
        { x: 450, y: 80 },  // Current location
    ];
    
    // Location markers (cities/points of interest)
    const locationMarkers = [
        { x: 50, y: 250, name: "New York" },
        { x: 150, y: 220, name: "London" },
        { x: 250, y: 150, name: "Dubai" },
        { x: 350, y: 130, name: "Singapore" },
        { x: 450, y: 80, name: "Tokyo" }
    ];
    
    // Animation variables
    let animationProgress = 0;
    let pulsePhase = 0;
    
    // Draw function
    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, mapCanvas.width, mapCanvas.height);
        
        // Draw background
        ctx.fillStyle = settings.backgroundColor;
        ctx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);
        
        // Draw grid
        drawGrid();
        
        // Draw trail
        drawTrail();
        
        // Draw location markers
        drawLocationMarkers();
        
        // Update animation
        animationProgress += settings.animationSpeed;
        if (animationProgress > trailPoints.length) {
            animationProgress = 0;
        }
        
        // Update pulse effect
        pulsePhase += settings.pulseSpeed;
        if (pulsePhase > Math.PI * 2) {
            pulsePhase = 0;
        }
        
        // Continue animation
        requestAnimationFrame(draw);
    }
    
    // Draw grid function
    function drawGrid() {
        ctx.strokeStyle = settings.gridColor;
        ctx.lineWidth = 1;
        
        // Draw horizontal grid lines
        for (let y = 0; y < mapCanvas.height; y += settings.gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(mapCanvas.width, y);
            ctx.stroke();
        }
        
        // Draw vertical grid lines
        for (let x = 0; x < mapCanvas.width; x += settings.gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, mapCanvas.height);
            ctx.stroke();
        }
    }
    
    // Draw trail function
    function drawTrail() {
        // Calculate how much of the trail to draw based on animation progress
        const progressIndex = Math.min(Math.floor(animationProgress), trailPoints.length - 1);
        const progressFraction = animationProgress - Math.floor(animationProgress);
        
        // Draw the glow effect
        ctx.shadowBlur = settings.glowRadius;
        ctx.shadowColor = settings.trailGlowColor;
        
        // Draw the trail path
        ctx.strokeStyle = settings.trailColor;
        ctx.lineWidth = settings.trailWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.beginPath();
        ctx.moveTo(trailPoints[0].x, trailPoints[0].y);
        
        // Draw completed segments
        for (let i = 1; i <= progressIndex; i++) {
            ctx.lineTo(trailPoints[i].x, trailPoints[i].y);
        }
        
        // Draw partial segment if needed
        if (progressIndex < trailPoints.length - 1 && progressFraction > 0) {
            const currentPoint = trailPoints[progressIndex];
            const nextPoint = trailPoints[progressIndex + 1];
            const partialX = currentPoint.x + (nextPoint.x - currentPoint.x) * progressFraction;
            const partialY = currentPoint.y + (nextPoint.y - currentPoint.y) * progressFraction;
            ctx.lineTo(partialX, partialY);
        }
        
        ctx.stroke();
        
        // Reset shadow for other elements
        ctx.shadowBlur = 0;
    }
    
    // Draw location markers function
    function drawLocationMarkers() {
        locationMarkers.forEach(marker => {
            // Draw marker circle
            ctx.beginPath();
            ctx.arc(marker.x, marker.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 247, 0.8)';
            ctx.fill();
            
            // Draw pulsing effect for Tokyo (current location)
            if (marker.name === "Tokyo") {
                const pulseSize = 5 + Math.sin(pulsePhase) * 3;
                ctx.beginPath();
                ctx.arc(marker.x, marker.y, pulseSize, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255, 0, 77, 0.8)';
                ctx.lineWidth = 2;
                ctx.stroke();
                
                // Add a second outer pulse
                const outerPulseSize = 10 + Math.sin(pulsePhase + Math.PI/2) * 5;
                ctx.beginPath();
                ctx.arc(marker.x, marker.y, outerPulseSize, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255, 0, 77, 0.4)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            
            // Draw marker label
            ctx.font = '12px "Roboto Mono", monospace';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.textAlign = 'center';
            ctx.fillText(marker.name, marker.x, marker.y - 15);
        });
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        mapCanvas.width = mapContainer.clientWidth;
        // No need to adjust height as we're using a fixed height
    });
    
    // Start the animation
    draw();
}