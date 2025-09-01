// Synthetic Voice Sample
// This script creates an audio player with waveform visualization for the suspect's voice

function initVoiceSample() {
    // Get the voice sample container
    const voiceSampleContainer = document.getElementById('voice-sample-container');
    if (!voiceSampleContainer) return;
    
    // Create the voice sample HTML
    voiceSampleContainer.innerHTML = `
        <div class="voice-sample">
            <div class="voice-sample-header">
                <div class="voice-sample-title">SYNTHETIC VOICE SAMPLE</div>
                <div class="voice-sample-status">FORENSIC AUDIO ANALYSIS</div>
            </div>
            <div class="voice-sample-player">
                <div class="player-controls">
                    <button class="play-button" id="voice-play-button">
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 5v14l11-7z" fill="#00FFF7"/>
                        </svg>
                    </button>
                    <div class="player-info">
                        <div class="sample-name">Suspect Voice Recording #V-2025-04-01</div>
                        <div class="sample-duration">00:08</div>
                    </div>
                </div>
                <div class="waveform-container" id="waveform-container">
                    <div class="waveform" id="waveform"></div>
                    <div class="waveform-progress" id="waveform-progress"></div>
                </div>
                <div class="voice-transcript">
                    <span class="transcript-text">"The One Piece is real... and so is the revolution."</span>
                </div>
            </div>
            <div class="voice-sample-footer">
                <div class="voice-analysis">
                    <div class="analysis-item">
                        <span class="analysis-label">Voice Match:</span>
                        <span class="analysis-value">98.7% Confidence</span>
                    </div>
                    <div class="analysis-item">
                        <span class="analysis-label">Emotional State:</span>
                        <span class="analysis-value">Fanatical Conviction</span>
                    </div>
                    <div class="analysis-item">
                        <span class="analysis-label">Background:</span>
                        <span class="analysis-value">Minimal Noise (Indoor Environment)</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Create the audio element
    const audioElement = document.createElement('audio');
    audioElement.id = 'voice-audio';
    audioElement.src = 'https://cdn.freesound.org/previews/459/459659_4766846-lq.mp3'; // Placeholder audio URL
    audioElement.style.display = 'none';
    document.body.appendChild(audioElement);
    
    // Initialize the waveform visualization
    initWaveform();
    
    // Add event listener to play button
    const playButton = document.getElementById('voice-play-button');
    if (playButton) {
        playButton.addEventListener('click', togglePlayback);
    }
    
    // Add hover effect to auto-play
    voiceSampleContainer.addEventListener('mouseenter', () => {
        if (audioElement.paused) {
            audioElement.play();
            updatePlayButton(false);
            animateWaveform(true);
        }
    });
}

// Function to initialize the waveform visualization
function initWaveform() {
    const waveformContainer = document.getElementById('waveform');
    if (!waveformContainer) return;
    
    // Create waveform bars
    let waveformHTML = '';
    const barCount = 50;
    
    for (let i = 0; i < barCount; i++) {
        const height = Math.random() * 70 + 30; // Random height between 30% and 100%
        waveformHTML += `<div class="waveform-bar" style="height: ${height}%"></div>`;
    }
    
    waveformContainer.innerHTML = waveformHTML;
    
    // Clone the waveform for the progress indicator
    const progressContainer = document.getElementById('waveform-progress');
    if (progressContainer) {
        progressContainer.innerHTML = waveformHTML;
    }
}

// Function to toggle audio playback
function togglePlayback() {
    const audioElement = document.getElementById('voice-audio');
    if (!audioElement) return;
    
    if (audioElement.paused) {
        audioElement.play();
        updatePlayButton(false);
        animateWaveform(true);
    } else {
        audioElement.pause();
        audioElement.currentTime = 0;
        updatePlayButton(true);
        animateWaveform(false);
    }
}

// Function to update the play button appearance
function updatePlayButton(isPlaying) {
    const playButton = document.getElementById('voice-play-button');
    if (!playButton) return;
    
    if (isPlaying) {
        playButton.innerHTML = `
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5v14l11-7z" fill="#00FFF7"/>
            </svg>
        `;
    } else {
        playButton.innerHTML = `
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" fill="#00FFF7"/>
            </svg>
        `;
    }
}

// Function to animate the waveform
function animateWaveform(isPlaying) {
    const waveformBars = document.querySelectorAll('.waveform-bar');
    const progressContainer = document.getElementById('waveform-progress');
    
    if (isPlaying) {
        // Animate each bar
        waveformBars.forEach(bar => {
            // Add pulsing animation
            bar.style.animation = 'pulse 0.5s infinite alternate';
        });
        
        // Animate progress
        if (progressContainer) {
            progressContainer.style.width = '0%';
            progressContainer.style.animation = 'progress 8s linear forwards';
        }
        
        // Reset progress when audio ends
        const audioElement = document.getElementById('voice-audio');
        if (audioElement) {
            audioElement.onended = function() {
                updatePlayButton(true);
                animateWaveform(false);
                progressContainer.style.width = '0%';
                progressContainer.style.animation = 'none';
            };
        }
    } else {
        // Stop animations
        waveformBars.forEach(bar => {
            bar.style.animation = 'none';
        });
        
        if (progressContainer) {
            progressContainer.style.animation = 'none';
        }
    }
}