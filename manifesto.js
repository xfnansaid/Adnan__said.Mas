// Declaration of Fanaticism - Recovered Manifesto
// This script creates a terminal-style scroll of the suspect's manifesto

function initManifesto() {
    // Get the manifesto container
    const manifestoContainer = document.getElementById('manifesto-container');
    if (!manifestoContainer) return;
    
    // Manifesto content - the suspect's delusional beliefs
    const manifestoLines = [
        "DECLARATION OF FANATICISM",
        "BY: LUFFY D. ADDICT",
        "------------------------",
        "",
        "When the world government refused to recognize Luffy's divinity, I knew I had to act.",
        "The Void Century? That's just history erased by Netflix.",
        "",
        "They call me crazy, but I've seen the truth. One Piece isn't just an anime.",
        "It's a blueprint for revolution.",
        "",
        "The corporations want you to believe it's fiction. They fear what happens when people realize",
        "the power of the Straw Hat. When they understand what it means to be truly free.",
        "",
        "I've studied every frame, every panel. The code is there for those with eyes to see.",
        "Gear 5 isn't just a power-up. It's an awakening. MY awakening.",
        "",
        "The World Government exists in our world too. They control the media, the internet,",
        "even what anime gets produced. But they can't stop what's coming.",
        "",
        "My followers understand. The Thousand Sunny Truthers grow stronger every day.",
        "We will bring the Dawn of the World, just as Oda prophesied.",
        "",
        "The One Piece is real. And when we find it, everything will change.",
        "",
        "I am not a terrorist. I am a revolutionary. Like Dragon. Like Roger.",
        "Like Luffy.",
        "",
        "The billboards were just the beginning. The VR filter is phase two.",
        "Soon, everyone will see what I see. Everyone will know what I know.",
        "",
        "They can't cancel what they can't catch. And they'll never catch me.",
        "Because I have something they don't have.",
        "",
        "I have the Will of D.",
        "",
        "// END OF RECOVERED TEXT FILE",
        "// INTERPOL FORENSIC ANALYSIS: SUBJECT DISPLAYS SEVERE DETACHMENT FROM REALITY"
    ];
    
    // Create the manifesto HTML
    let manifestoHTML = `
        <div class="manifesto-terminal">
            <div class="terminal-header">
                <div class="terminal-title">RECOVERED MANIFESTO</div>
                <div class="terminal-controls">
                    <span class="control red"></span>
                    <span class="control yellow"></span>
                    <span class="control green"></span>
                </div>
            </div>
            <div class="terminal-body" id="terminal-body">
                <div class="terminal-content" id="terminal-content"></div>
                <div class="terminal-cursor"></div>
            </div>
            <div class="terminal-footer">
                <div class="terminal-status">INTERPOL EVIDENCE #4599F - RECOVERED FROM SUSPECT'S DEVICE</div>
            </div>
        </div>
    `;
    
    // Add the manifesto HTML to the container
    manifestoContainer.innerHTML = manifestoHTML;
    
    // Get the terminal content element
    const terminalContent = document.getElementById('terminal-content');
    
    // Function to type out the manifesto with a typewriter effect
    let lineIndex = 0;
    let charIndex = 0;
    let currentText = '';
    
    function typeManifesto() {
        if (lineIndex < manifestoLines.length) {
            const currentLine = manifestoLines[lineIndex];
            
            if (charIndex < currentLine.length) {
                // Add next character
                currentText += currentLine.charAt(charIndex);
                terminalContent.innerHTML = currentText + '<span class="terminal-cursor"></span>';
                charIndex++;
                
                // Random typing speed for realistic effect
                const typingSpeed = Math.random() * 50 + 30;
                setTimeout(typeManifesto, typingSpeed);
            } else {
                // Move to next line
                currentText += '<br>';
                lineIndex++;
                charIndex = 0;
                
                // Pause between lines
                const linePause = Math.random() * 300 + 100;
                setTimeout(typeManifesto, linePause);
            }
        } else {
            // Typing complete, add glitch effects
            addGlitchEffects();
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeManifesto, 1000);
    
    // Function to add glitch effects to the terminal
    function addGlitchEffects() {
        const terminal = document.querySelector('.manifesto-terminal');
        
        // Add occasional glitch effect
        setInterval(() => {
            terminal.classList.add('glitch');
            setTimeout(() => {
                terminal.classList.remove('glitch');
            }, 200);
        }, 5000);
        
        // Add occasional text corruption
        setInterval(() => {
            const textElements = terminalContent.innerHTML.split('<br>');
            const randomLineIndex = Math.floor(Math.random() * textElements.length);
            
            if (textElements[randomLineIndex] && textElements[randomLineIndex].length > 5) {
                const originalLine = textElements[randomLineIndex];
                
                // Corrupt the line with random characters
                let corruptedLine = '';
                for (let i = 0; i < originalLine.length; i++) {
                    if (Math.random() < 0.1) {
                        corruptedLine += String.fromCharCode(Math.floor(Math.random() * 26) + 97);
                    } else {
                        corruptedLine += originalLine.charAt(i);
                    }
                }
                
                textElements[randomLineIndex] = corruptedLine;
                terminalContent.innerHTML = textElements.join('<br>');
                
                // Restore original line after a short delay
                setTimeout(() => {
                    textElements[randomLineIndex] = originalLine;
                    terminalContent.innerHTML = textElements.join('<br>');
                }, 500);
            }
        }, 10000);
    }
}