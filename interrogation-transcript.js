// Mock Interrogation Transcript
// This script creates a stylized dialogue between agent and suspect

function initInterrogationTranscript() {
    // Get the interrogation transcript container
    const interrogationContainer = document.getElementById('interrogation-container');
    if (!interrogationContainer) {
        console.error('Interrogation container not found');
        return;
    }
    console.log('Initializing interrogation transcript...');
    
    // Transcript data - dialogue between agent and suspect
    const transcriptLines = [
        { speaker: 'SYSTEM', text: 'INTERPOL INTERROGATION TRANSCRIPT #INT-2025-04-02-143' },
        { speaker: 'SYSTEM', text: 'SUBJECT: LUFFY D. ADDICT' },
        { speaker: 'SYSTEM', text: 'LOCATION: TOKYO DETENTION FACILITY' },
        { speaker: 'SYSTEM', text: 'INTERROGATOR: AGENT 14 (CYBER DIVISION)' },
        { speaker: 'SYSTEM', text: '--- BEGIN TRANSCRIPT ---' },
        { speaker: 'Agent 14', text: 'State your name for the record.' },
        { speaker: 'Suspect', text: 'You know who I am. The man who will be King of the Pirates.' },
        { speaker: 'Agent 14', text: 'Your real name.' },
        { speaker: 'Suspect', text: 'Monkey D. Luffy.' },
        { speaker: 'Agent 14', text: 'That\'s a fictional character. You are not Luffy.' },
        { speaker: 'Suspect', text: 'Reality is just what people agree on. Enough people believe in me, and I become real.' },
        { speaker: 'Agent 14', text: 'Why did you hijack Tokyo\'s billboard network?' },
        { speaker: 'Suspect', text: 'To show the world Episode 1071 in 8K.' },
        { speaker: 'Agent 14', text: 'You\'re insane.' },
        { speaker: 'Suspect', text: 'No. I\'m Joyboy.' },
        { speaker: 'Agent 14', text: 'You disrupted traffic systems, caused panic, and violated international cyber laws.' },
        { speaker: 'Suspect', text: 'The World Government always tries to hide the truth.' },
        { speaker: 'Agent 14', text: 'There is no World Government. This isn\'t an anime.' },
        { speaker: 'Suspect', text: 'Then why do you have a CP-0 agent outside this room?' },
        { speaker: 'Agent 14', text: 'What do you know about the "Thousand Sunny Truthers"?' },
        { speaker: 'Suspect', text: 'My nakama. They understand what\'s coming. The Dawn of the World.' },
        { speaker: 'Agent 14', text: 'We\'ve arrested three of your associates. They\'re cooperating.' },
        { speaker: 'Suspect', text: 'Impossible. My crew would never betray me.' },
        { speaker: 'Agent 14', text: 'They\'re not fictional characters. They\'re real people you manipulated.' },
        { speaker: 'Suspect', text: 'Have you ever considered that you\'re the one being manipulated?' },
        { speaker: 'Agent 14', text: 'What was the purpose of the VR filter?' },
        { speaker: 'Suspect', text: 'To help people see. Most people go through life with their eyes closed.' },
        { speaker: 'Agent 14', text: 'It caused seizures in 17 people.' },
        { speaker: 'Suspect', text: 'Awakening is painful. Ask Luffy about Gear 5.' },
        { speaker: 'Agent 14', text: 'Where are the rest of your followers?' },
        { speaker: 'Suspect', text: 'Everywhere. The One Piece is real, and they\'re going to find it.' },
        { speaker: 'Agent 14', text: 'This interview is over. You\'ll be transferred to psychiatric evaluation.' },
        { speaker: 'Suspect', text: 'You can\'t cage the future Pirate King.' },
        { speaker: 'SYSTEM', text: '[Suspect begins singing "Binks\' Sake"]' },
        { speaker: 'SYSTEM', text: '--- END TRANSCRIPT ---' },
        { speaker: 'SYSTEM', text: 'PSYCHOLOGICAL ASSESSMENT: SUBJECT DISPLAYS SEVERE DELUSIONAL DISORDER WITH COMPLETE IMMERSION IN FICTIONAL NARRATIVE' }
    ];
    
    // Create the interrogation transcript HTML
    let transcriptHTML = `
        <div class="interrogation-transcript">
            <div class="transcript-header">
                <div class="transcript-title">INTERROGATION TRANSCRIPT</div>
                <div class="transcript-classification">CLASSIFIED</div>
            </div>
            <div class="transcript-body" id="transcript-body">
    `;
    
    // Add transcript lines to the HTML
    transcriptLines.forEach(line => {
        if (line.speaker === 'SYSTEM') {
            transcriptHTML += `<div class="transcript-system">${line.text}</div>`;
        } else {
            transcriptHTML += `
                <div class="transcript-line">
                    <div class="transcript-speaker ${line.speaker === 'Suspect' ? 'suspect' : 'agent'}">${line.speaker}:</div>
                    <div class="transcript-text">${line.text}</div>
                </div>
            `;
        }
    });
    
    transcriptHTML += `
            </div>
            <div class="transcript-footer">
                <div class="transcript-watermark">INTERPOL CONFIDENTIAL</div>
            </div>
        </div>
    `;
    
    // Add the transcript HTML to the container
    interrogationContainer.innerHTML = transcriptHTML;
    
    // Add typewriter effect to transcript lines
    const transcriptBody = document.getElementById('transcript-body');
    if (transcriptBody) {
        const lines = transcriptBody.children;
        
        // Hide all lines initially
        for (let i = 0; i < lines.length; i++) {
            lines[i].style.opacity = '0';
            lines[i].style.transform = 'translateY(10px)';
        }
        
        // Reveal lines one by one with a delay
        for (let i = 0; i < lines.length; i++) {
            setTimeout(() => {
                lines[i].style.opacity = '1';
                lines[i].style.transform = 'translateY(0)';
            }, i * 100);
        }
    }
}