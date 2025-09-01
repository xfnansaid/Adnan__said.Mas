// Real Map with Movement Pattern Visualization
document.addEventListener('DOMContentLoaded', function() {
    initRealMap();
});

function initRealMap() {
    const realMapContainer = document.getElementById('real-map-container');
    if (!realMapContainer) return;
    
    // Clear any existing content
    realMapContainer.innerHTML = '';
    
    // Create a div for the Leaflet map
    const mapDiv = document.createElement('div');
    mapDiv.id = 'real-map';
    mapDiv.style.height = '300px';
    mapDiv.style.width = '100%';
    mapDiv.style.borderRadius = '5px';
    mapDiv.style.border = '1px solid rgba(0, 255, 247, 0.4)';
    realMapContainer.appendChild(mapDiv);
    
    // Initialize the map
    const map = L.map('real-map').setView([35.6895, 139.6917], 3); // Tokyo coordinates as center
    
    // Add a dark-themed map layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);
    
    // Suspect's movement path coordinates (real-world lat/lng)
    const movementPath = [
        [40.7128, -74.0060], // New York
        [42.3601, -71.0589], // Boston
        [51.5074, -0.1278],  // London
        [48.8566, 2.3522],   // Paris
        [25.2048, 55.2708],  // Dubai
        [1.3521, 103.8198],  // Singapore
        [35.6895, 139.6917]  // Tokyo (current location)
    ];
    
    // Create a polyline for the movement path
    const pathLine = L.polyline(movementPath, {
        color: 'rgba(255, 0, 77, 0.8)',
        weight: 3,
        opacity: 0.8,
        lineJoin: 'round'
    }).addTo(map);
    
    // Add markers for each location
    const locationNames = ["New York", "Boston", "London", "Paris", "Dubai", "Singapore", "Tokyo"];
    
    // Custom icon for markers
    const markerIcon = L.divIcon({
        className: 'custom-map-marker',
        html: '<div class="marker-inner"></div>',
        iconSize: [12, 12],
        iconAnchor: [6, 6]
    });
    
    // Custom icon for current location
    const currentLocationIcon = L.divIcon({
        className: 'custom-map-marker current',
        html: '<div class="marker-inner current"></div><div class="pulse-ring"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });
    
    // Add markers with popups
    movementPath.forEach((coord, index) => {
        const isCurrentLocation = index === movementPath.length - 1;
        const icon = isCurrentLocation ? currentLocationIcon : markerIcon;
        
        const marker = L.marker(coord, {icon: icon}).addTo(map);
        
        // Add popup with location info
        const date = new Date(2025, 0, 15 + (index * 15));
        const formattedDate = date.toISOString().split('T')[0];
        
        marker.bindPopup(`
            <div class="map-popup">
                <h4>${locationNames[index]}</h4>
                <p>Date: ${formattedDate}</p>
                ${isCurrentLocation ? '<p class="current-location">Current Location</p>' : ''}
            </div>
        `);
    });
    
    // Animate the path to show movement over time
    animateMovement(map, movementPath);
    
    // Add timeline slider for movement visualization
    addTimelineSlider(realMapContainer, map, movementPath, locationNames);
}

function animateMovement(map, path) {
    // Create a moving marker that follows the path
    const movingMarker = L.divIcon({
        className: 'moving-marker',
        html: '<div class="moving-marker-inner"></div>',
        iconSize: [10, 10],
        iconAnchor: [5, 5]
    });
    
    const marker = L.marker(path[0], {icon: movingMarker}).addTo(map);
    
    let step = 0;
    const totalSteps = 100; // Animation smoothness
    let currentSegment = 0;
    
    function animate() {
        if (currentSegment >= path.length - 1) {
            currentSegment = 0;
            step = 0;
        }
        
        const start = path[currentSegment];
        const end = path[currentSegment + 1];
        
        const lat = start[0] + (end[0] - start[0]) * (step / totalSteps);
        const lng = start[1] + (end[1] - start[1]) * (step / totalSteps);
        
        marker.setLatLng([lat, lng]);
        
        step++;
        if (step > totalSteps) {
            step = 0;
            currentSegment++;
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function addTimelineSlider(container, map, path, locationNames) {
    // Create timeline slider container
    const sliderContainer = document.createElement('div');
    sliderContainer.className = 'map-timeline-slider';
    container.appendChild(sliderContainer);
    
    // Create slider track
    const sliderTrack = document.createElement('div');
    sliderTrack.className = 'timeline-track';
    sliderContainer.appendChild(sliderTrack);
    
    // Add timeline markers
    path.forEach((coord, index) => {
        const marker = document.createElement('div');
        marker.className = 'timeline-marker';
        marker.style.left = `${(index / (path.length - 1)) * 100}%`;
        marker.textContent = locationNames[index];
        sliderTrack.appendChild(marker);
    });
    
    // Create slider input
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = path.length - 1;
    slider.step = '0.01';
    slider.value = '0';
    slider.className = 'map-slider';
    sliderContainer.appendChild(slider);
    
    // Add event listener to slider
    slider.addEventListener('input', function() {
        const value = parseFloat(this.value);
        const index = Math.floor(value);
        const fraction = value - index;
        
        // Highlight current marker
        const markers = sliderTrack.querySelectorAll('.timeline-marker');
        markers.forEach((marker, i) => {
            if (i === index) {
                marker.classList.add('active');
            } else {
                marker.classList.remove('active');
            }
        });
        
        // If we're between two points, interpolate
        if (index < path.length - 1 && fraction > 0) {
            const start = path[index];
            const end = path[index + 1];
            
            const lat = start[0] + (end[0] - start[0]) * fraction;
            const lng = start[1] + (end[1] - start[1]) * fraction;
            
            map.panTo([lat, lng]);
        } else {
            map.panTo(path[index]);
        }
    });
}