// Criminal Chat Logs
// This script creates a UI for displaying intercepted chat messages

function initCriminalChat() {
    // Get the chat logs container
    const chatLogsContainer = document.getElementById('criminal-chat-container');
    if (!chatLogsContainer) return;
    
    // Chat messages data
    const chatMessages = [
        {
            timestamp: '2025-03-25 14:23',
            username: 'Strawhat_Savior',
            message: 'They\'re gonna cancel me? Let \'em try.',
            avatar: 'https://via.placeholder.com/40?text=LS',
            highlighted: true
        },
        {
            timestamp: '2025-03-25 14:24',
            username: 'Zoro.exe',
            message: 'We\'ve secured the convention center access codes.',
            avatar: 'https://via.placeholder.com/40?text=Z',
            highlighted: false
        },
        {
            timestamp: '2025-03-25 14:26',
            username: 'Gear5_Lord',
            message: 'The Grand Line is the internet now.',
            avatar: 'https://via.placeholder.com/40?text=G5',
            highlighted: true
        },
        {
            timestamp: '2025-03-25 14:28',
            username: 'Nami_Storm',
            message: 'Funds transferred. VR headsets will arrive tomorrow.',
            avatar: 'https://via.placeholder.com/40?text=NS',
            highlighted: false
        },
        {
            timestamp: '2025-03-25 14:30',
            username: 'SniperKing89',
            message: 'Posters are ready. QR codes embedded as requested.',
            avatar: 'https://via.placeholder.com/40?text=SK',
            highlighted: false
        },
        {
            timestamp: '2025-03-25 14:32',
            username: 'MarineKiller420',
            message: 'Anime IS justice.',
            avatar: 'https://via.placeholder.com/40?text=MK',
            highlighted: true
        },
        {
            timestamp: '2025-03-25 14:35',
            username: 'Strawhat_Savior',
            message: 'The world will know the truth about One Piece.',
            avatar: 'https://via.placeholder.com/40?text=LS',
            highlighted: true
        },
        {
            timestamp: '2025-03-25 14:37',
            username: 'TonyTony_MD',
            message: 'Medical supplies secured for the operation.',
            avatar: 'https://via.placeholder.com/40?text=TT',
            highlighted: false
        },
        {
            timestamp: '2025-03-25 14:40',
            username: 'Gear5_Lord',
            message: 'When the billboards light up, it\'ll be the dawn of a new era! 🏴‍☠️',
            avatar: 'https://via.placeholder.com/40?text=G5',
            highlighted: true
        },
        {
            timestamp: '2025-03-25 14:42',
            username: 'BlackLeg_Cook',
            message: 'Supply routes confirmed. All teams in position.',
            avatar: 'https://via.placeholder.com/40?text=BL',
            highlighted: false
        },
        {
            timestamp: '2025-03-25 14:45',
            username: 'Strawhat_Savior',
            message: 'Remember our goal. I\'m gonna be the Pirate King! 👑',
            avatar: 'https://via.placeholder.com/40?text=LS',
            highlighted: true
        }
    ];
    
    // Create the chat logs HTML
    let chatHTML = `
        <div class="criminal-chat">
            <div class="chat-header">
                <div class="chat-title">
                    <div class="chat-icon">🔒</div>
                    <div class="chat-channel">INTERCEPTED COMMUNICATIONS</div>
                </div>
                <div class="chat-status">ENCRYPTED CHANNEL: "Thousand Sunny Truthers"</div>
            </div>
            <div class="chat-messages" id="chat-messages">
    `;
    
    // Add messages to the HTML
    chatMessages.forEach(msg => {
        chatHTML += `
            <div class="chat-message ${msg.highlighted ? 'highlighted' : ''}">
                <div class="message-avatar" style="background-image: url('${msg.avatar}')"></div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-username">${msg.username}</span>
                        <span class="message-timestamp">${msg.timestamp}</span>
                    </div>
                    <div class="message-text">${formatMessageText(msg.message)}</div>
                </div>
            </div>
        `;
    });
    
    chatHTML += `
            </div>
            <div class="chat-footer">
                <div class="chat-input-container">
                    <input type="text" class="chat-input" placeholder="Message intercepted..." disabled>
                    <button class="chat-send" disabled>Send</button>
                </div>
                <div class="chat-encryption-notice">🔒 End-to-end encrypted | Last activity: 2 hours ago</div>
            </div>
        </div>
    `;
    
    // Add the chat HTML to the container
    chatLogsContainer.innerHTML = chatHTML;
    
    // Auto-scroll to bottom of chat
    const chatMessagesContainer = document.getElementById('chat-messages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Add glitch effect to messages periodically
    setInterval(() => {
        const messages = document.querySelectorAll('.chat-message');
        const randomIndex = Math.floor(Math.random() * messages.length);
        const message = messages[randomIndex];
        
        message.classList.add('glitch');
        setTimeout(() => {
            message.classList.remove('glitch');
        }, 500);
    }, 5000);
}

// Helper function to format message text with emojis and formatting
function formatMessageText(text) {
    // Replace emoji codes with actual emojis
    text = text.replace(/:pirate:/g, '🏴‍☠️');
    text = text.replace(/:crown:/g, '👑');
    text = text.replace(/:sword:/g, '⚔️');
    
    // Add formatting for special syntax
    text = text.replace(/\*([^*]+)\*/g, '<strong>$1</strong>'); // Bold
    text = text.replace(/\_([^_]+)\_/g, '<em>$1</em>'); // Italic
    text = text.replace(/\~([^~]+)\~/g, '<del>$1</del>'); // Strikethrough
    
    return text;
}

// Auto-initialize when the script loads
document.addEventListener('DOMContentLoaded', function() {
    initCriminalChat();
});