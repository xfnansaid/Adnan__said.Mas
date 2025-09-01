// Case File Generator
// This script generates a fake Interpol case file for download

function generateCaseFile() {
    // Create the case file content as HTML
    const caseFileContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>INTERPOL CASE FILE #OPC-1143</title>
        <style>
            body {
                font-family: 'Courier New', monospace;
                background-color: #f5f5f5;
                padding: 40px;
                color: #333;
                line-height: 1.6;
            }
            .case-file {
                max-width: 800px;
                margin: 0 auto;
                background-color: white;
                padding: 30px;
                box-shadow: 0 0 20px rgba(0,0,0,0.1);
                position: relative;
            }
            .header {
                text-align: center;
                border-bottom: 2px solid #000;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }
            .interpol-logo {
                font-weight: bold;
                font-size: 24px;
                letter-spacing: 2px;
            }
            .case-number {
                font-size: 18px;
                margin: 10px 0;
            }
            .classification {
                display: inline-block;
                border: 2px solid #cc0000;
                color: #cc0000;
                padding: 5px 15px;
                font-weight: bold;
                transform: rotate(-5deg);
                position: absolute;
                top: 30px;
                right: 40px;
            }
            h1 {
                font-size: 22px;
                margin-top: 30px;
            }
            h2 {
                font-size: 18px;
                border-bottom: 1px solid #ddd;
                padding-bottom: 5px;
            }
            .redacted {
                background-color: #000;
                color: transparent;
                user-select: none;
            }
            .evidence-item {
                border: 1px solid #ddd;
                padding: 10px;
                margin: 10px 0;
                background-color: #f9f9f9;
            }
            .evidence-tag {
                font-weight: bold;
                color: #555;
            }
            .footer {
                margin-top: 50px;
                text-align: center;
                font-size: 12px;
                color: #777;
            }
            .witness-statement {
                font-style: italic;
                border-left: 3px solid #ddd;
                padding-left: 15px;
                margin: 15px 0;
            }
            .timeline-item {
                display: flex;
                margin-bottom: 10px;
            }
            .timeline-date {
                width: 120px;
                font-weight: bold;
            }
            @media print {
                body {
                    padding: 0;
                    background: none;
                }
                .case-file {
                    box-shadow: none;
                }
            }
        </style>
    </head>
    <body>
        <div class="case-file">
            <div class="classification">TOP SECRET</div>
            <div class="header">
                <div class="interpol-logo">INTERPOL CYBER CELL</div>
                <div class="case-number">CASE FILE #OPC-1143</div>
                <div>CLASSIFIED INFORMATION</div>
            </div>
            
            <h1>SUSPECT PROFILE: ADNAN SAID</h1>
            
            <h2>1. SUSPECT BACKGROUND</h2>
            <p>Subject identified as "Adnan Said" (codename: "addupapa") is a 10-year-old individual of Indian nationality, specifically from the Malabar side of India. Subject displays extreme fanatical behavior centered around Japanese animated series "One Piece" and has demonstrated capabilities of advanced cyber infiltration and mass media manipulation.</p>
            <p>Psychological evaluation indicates <span class="redacted">severe detachment from reality with messiah complex</span> and believes himself to be the physical manifestation of fictional character Monkey D. Luffy.</p>
            <p>Known aliases include "Pirate King Fanatic" and "Gear Fifth Phantom". Subject is considered <span class="redacted">extremely dangerous due to unpredictable behavior and extensive network of followers</span>.</p>
            
            <h2>2. DIGITAL EVIDENCE LOGS</h2>
            <div class="evidence-item">
                <p><span class="evidence-tag">EVIDENCE #4587A:</span> Seized Straw Hat with embedded microprocessor and AR display capabilities. Analysis indicates hat serves as both symbolic item and communication device with syndicate members.</p>
            </div>
            <div class="evidence-item">
                <p><span class="evidence-tag">EVIDENCE #4588B:</span> Custom WANTED posters created by suspect, featuring self-portrait with bounty of 1.5 billion. Posters contain <span class="redacted">embedded QR codes linking to encrypted communication channels</span>.</p>
            </div>
            <div class="evidence-item">
                <p><span class="evidence-tag">EVIDENCE #4590C:</span> Hard drive labeled "Bink's Sake" containing 16TB of <span class="redacted">malware designed to hijack public display systems</span> and broadcast One Piece content.</p>
            </div>
            <div class="evidence-item">
                <p><span class="evidence-tag">EVIDENCE #4591D:</span> Photograph of suspect's One Piece tattoo with <span class="redacted">embedded RFID chip allowing access to restricted areas</span> at multiple convention centers.</p>
            </div>
            <div class="evidence-item">
                <p><span class="evidence-tag">EVIDENCE #4595E:</span> Recovered files from "Marineford servers" showing plans to <span class="redacted">simultaneously hijack digital billboards in 12 major cities</span>.</p>
            </div>
            
            <h2>3. WITNESS STATEMENTS</h2>
            <div class="witness-statement">
                <p>"I was at Tokyo Anime Expo when suddenly all screens started showing One Piece episodes. Then this guy in a straw hat jumped on stage yelling 'I'm gonna be king of the pirates!' Security tried to remove him but he had at least 20 followers who created a distraction." - Witness A, Convention Attendee</p>
            </div>
            <div class="witness-statement">
                <p>"He approached me online claiming to be recruiting for 'The Thousand Sunny Truthers'. Said something about how 'the World Government' was hiding the truth about One Piece and that <span class="redacted">they were planning something big to 'wake people up'</span>." - Witness B, Former Syndicate Member</p>
            </div>
            <div class="witness-statement">
                <p>"The suspect was a regular customer. Always wore that straw hat and talked about anime. Seemed harmless until I saw him <span class="redacted">testing some kind of device that could override electronic displays</span>. When I asked about it, he just smiled and said 'the revolution is coming'." - Witness C, Cafe Owner</p>
            </div>
            
            <h2>4. TIMELINE OF EVENTS</h2>
            <div class="timeline-item">
                <div class="timeline-date">2024-12-15</div>
                <div class="timeline-event">First identified at New York Anime Convention distributing modified VR headsets.</div>
            </div>
            <div class="timeline-item">
                <div class="timeline-date">2025-01-22</div>
                <div class="timeline-event">Digital billboards in Seoul hijacked to display One Piece content for 37 minutes.</div>
            </div>
            <div class="timeline-item">
                <div class="timeline-date">2025-02-18</div>
                <div class="timeline-event"><span class="redacted">Recruitment drive for "The Thousand Sunny Truthers" identified on dark web forums.</span></div>
            </div>
            <div class="timeline-item">
                <div class="timeline-date">2025-03-10</div>
                <div class="timeline-event">Attempted infiltration of Interpol systems detected, originating from <span class="redacted">location in East Asia</span>.</div>
            </div>
            <div class="timeline-item">
                <div class="timeline-date">2025-04-01</div>
                <div class="timeline-event">Subject identified at Tokyo Anime Expo 2025, Hall 3. <span class="redacted">Mass deployment of AR filter causing "Gear 5" hallucinations among attendees.</span></div>
            </div>
            
            <h2>5. CURRENT STATUS</h2>
            <p>Subject remains at large. Bounty increased to $50 million for information leading to capture. All agents are advised to <span class="redacted">approach with extreme caution as subject has demonstrated willingness to create public disturbances</span> and has loyal following willing to assist in evasion tactics.</p>
            <p>Interpol Cyber Cell continues monitoring all anime conventions and digital platforms for activity. <span class="redacted">Special attention to be paid to upcoming One Piece film release dates as potential targets.</span></p>
            
            <div class="footer">
                <p>INTERPOL CLASSIFIED DOCUMENT - UNAUTHORIZED DISTRIBUTION IS PROHIBITED</p>
                <p>Page 1 of 1 - Case File #OPC-1143 - Generated: ${new Date().toISOString().split('T')[0]}</p>
            </div>
        </div>
    </body>
    </html>
    `;
    
    // Create a Blob from the HTML content
    const blob = new Blob([caseFileContent], { type: 'text/html' });
    
    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary link element to trigger the download
    const link = document.createElement('a');
    link.href = url;
    link.download = 'INTERPOL_CASE_FILE_OPC-1143.html';
    
    // Append the link to the body, click it, and remove it
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Revoke the URL to free up memory
    setTimeout(() => URL.revokeObjectURL(url), 100);
}