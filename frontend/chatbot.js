document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing chatbot...');
    // Check if chatbot icon exists
    const chatbotIcon = document.getElementById('chatbotIcon');
    console.log('Chatbot icon element:', chatbotIcon);
    if (!chatbotIcon) {
        console.error('Chatbot icon not found!');
        return;
    }
    
    // Create chat panel
    const chatPanel = document.createElement('div');
    chatPanel.id = 'chat-panel';
    chatPanel.classList.add('chat-panel');
    chatPanel.style.display = 'none'; // Explicitly set initial display to none
    document.body.appendChild(chatPanel);
    
    // Create chat header
    const chatHeader = document.createElement('div');
    chatHeader.className = 'chat-header';
    chatHeader.innerHTML = `
        <h3>Chat with FinXpert</h3>
        <span class="close-chat">&times;</span>
    `;
    chatPanel.appendChild(chatHeader);
    
    // Create chat body
    const chatBody = document.createElement('div');
    chatBody.className = 'chat-body';
    chatBody.innerHTML = `
        <div id="chat-messages"></div>
    `;
    chatPanel.appendChild(chatBody);
    
    // Create chat footer
    const chatFooter = document.createElement('div');
    chatFooter.className = 'chat-footer';
    chatFooter.innerHTML = `
        <div class="input-area">
            <input type="text" id="user-input" placeholder="Ask me anything about finance...">
            <div class="chat-actions">
                <button id="voice-button" class="voice-button" type="button">
                    <i class="fas fa-microphone"></i>
                </button>
                <button id="send-button" type="button">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    `;
    chatPanel.appendChild(chatFooter);
    
    // Add welcome message
    setTimeout(() => {
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages) {
            const welcomeDiv = document.createElement('div');
            welcomeDiv.className = 'message bot';
            
            const welcomeContent = document.createElement('div');
            welcomeContent.className = 'message-content';
            welcomeContent.innerHTML = 'Hello! I\'m your FinXpert Assistant. How can I help you with financial insights today?';
            
            welcomeDiv.appendChild(welcomeContent);
            chatMessages.appendChild(welcomeDiv);
        }
    }, 500);
    
    // Toggle chat panel when icon is clicked
    chatbotIcon.addEventListener('click', function() {
        console.log('Chatbot icon clicked!');
        console.log('Current display:', chatPanel.style.display);
        
        if (chatPanel.style.display === 'flex') {
            chatPanel.style.display = 'none';
        } else {
            chatPanel.style.display = 'flex';
            document.getElementById('user-input').focus();
        }
        console.log('New display:', chatPanel.style.display);
    });
    
    // Close chat when close button is clicked
    const closeButton = chatPanel.querySelector('.close-chat');
    if (closeButton) {
        closeButton.addEventListener('click', function() {
            chatPanel.style.display = 'none';
        });
    }
    
    // Initialize Speech Recognition
    let recognition = null;
    let isRecognizing = false;
    const voiceStatus = document.getElementById('voice-status');
    
    // Check for Speech Recognition API support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        // Initialize with the appropriate API version
        recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        
        // Set up event handlers
        recognition.onstart = function() {
            isRecognizing = true;
            if (voiceStatus) voiceStatus.style.display = 'block';
            const voiceButton = document.getElementById('voice-button');
            if (voiceButton) voiceButton.classList.add('listening');
        };
        
        recognition.onresult = function(event) {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) {
                    transcript = event.results[i][0].transcript.trim();
                }
            }
            
            if (transcript) {
                // Set the transcript to the input field
                const userInput = document.getElementById('user-input');
                if (userInput) {
                    userInput.value = transcript;
                    console.log('Speech recognized:', transcript);
                }
            }
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            stopRecognition();
        };
        
        recognition.onend = function() {
            stopRecognition();
            // Send the message automatically if we have a recognized transcript
            if (document.getElementById('user-input').value.trim() !== '') {
                document.getElementById('send-button').click();
            }
        };
    } else {
        console.warn('Speech Recognition API not supported in this browser');
    }
    
    function stopRecognition() {
        if (recognition && isRecognizing) {
            recognition.stop();
        }
        isRecognizing = false;
        if (voiceStatus) voiceStatus.style.display = 'none';
        const voiceButton = document.getElementById('voice-button');
        if (voiceButton) voiceButton.classList.remove('listening');
    }
    
    // Text-to-Speech functionality
    function speakText(text) {
        if ('speechSynthesis' in window) {
            // Stop any current speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            
            // Get available voices
            let voices = window.speechSynthesis.getVoices();
            
            // If voices aren't loaded yet, wait for them
            if (voices.length === 0) {
                window.speechSynthesis.onvoiceschanged = function() {
                    voices = window.speechSynthesis.getVoices();
                    setPreferredVoice(utterance, voices);
                    window.speechSynthesis.speak(utterance);
                };
            } else {
                setPreferredVoice(utterance, voices);
                window.speechSynthesis.speak(utterance);
            }
        } else {
            console.warn('Text-to-Speech not supported in this browser');
        }
    }
    
    function setPreferredVoice(utterance, voices) {
        // Try to find a natural-sounding English voice
        const preferredVoices = voices.filter(voice => 
            voice.lang.includes('en-') && 
            (voice.name.includes('Natural') || voice.name.includes('Google') || voice.name.includes('Female'))
        );
        
        if (preferredVoices.length > 0) {
            utterance.voice = preferredVoices[0];
        }
    }
    
    // Initialize send button functionality
    const sendButton = document.getElementById('send-button');
    const userInput = document.getElementById('user-input');
    const voiceButton = document.getElementById('voice-button');
    
    if (voiceButton) {
        voiceButton.addEventListener('click', function() {
            if (recognition) {
                if (isRecognizing) {
                    stopRecognition();
                } else {
                    // Clear current input
                    if (userInput) userInput.value = '';
                    recognition.start();
                }
            } else {
                alert('Speech recognition is not supported in your browser.');
            }
        });
    }
    
    if (sendButton && userInput) {
        sendButton.addEventListener('click', function() {
            const message = userInput.value.trim();
            if (message === '') return;
            
            // Add user message to chat
            const chatMessages = document.getElementById('chat-messages');
            if (chatMessages) {
                const userMessageDiv = document.createElement('div');
                userMessageDiv.className = 'message user';
                
                const userContent = document.createElement('div');
                userContent.className = 'message-content';
                userContent.textContent = message;
                
                userMessageDiv.appendChild(userContent);
                chatMessages.appendChild(userMessageDiv);
                
                // Clear input
                userInput.value = '';
                
                // Simulate bot response
                setTimeout(() => {
                    const botMessageDiv = document.createElement('div');
                    botMessageDiv.className = 'message bot';
                    
                    const botContent = document.createElement('div');
                    botContent.className = 'message-content';
                    const response = getBotResponse(message);
                    botContent.innerHTML = response;
                    
                    botMessageDiv.appendChild(botContent);
                    chatMessages.appendChild(botMessageDiv);
                    
                    // Scroll to the bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    
                    // Speak the response aloud
                    speakText(response.replace(/<[^>]*>/g, ''));  // Remove HTML tags for speech
                }, 1000);
            }
        });
        
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendButton.click();
            }
        });
    }
    
    // Load Font Awesome for icons
    if (!document.getElementById('fontawesome-css')) {
        const fontAwesome = document.createElement('link');
        fontAwesome.id = 'fontawesome-css';
        fontAwesome.rel = 'stylesheet';
        fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
        document.head.appendChild(fontAwesome);
    }
});

// Simple bot response function
function getBotResponse(message) {
    message = message.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi')) {
        return 'Hello! How can I help you with your financial questions today?';
    } else if (message.includes('gdp') || message.includes('growth')) {
        return 'India\'s GDP growth is projected to be 7.5% in 2024, one of the highest among major economies. Would you like to see our detailed economic analysis?';
    } else if (message.includes('inflation') || message.includes('cpi')) {
        return 'The inflation rate has been moderating and is currently at 4.5%, within RBI\'s target range. Our AI models predict further moderation to 4.0% by the end of next year.';
    } else if (message.includes('stock') || message.includes('market') || message.includes('sensex') || message.includes('nifty')) {
        return 'The Indian stock market has been performing well with Sensex at 86,784 and Nifty at 26,475 as of December 2024, representing more than 20% annual growth.';
    } else if (message.includes('sector') || message.includes('industry')) {
        return 'The IT sector is leading growth at 18.7%, followed by Banking (15.4%) and Healthcare (13.8%). Would you like specific insights on any particular sector?';
    } else if (message.includes('interest') || message.includes('rate') || message.includes('repo')) {
        return 'The RBI repo rate is currently at 5.75%, after gradual cuts through 2024. This has supported economic growth while maintaining inflation within target range.';
    } else if (message.includes('thank')) {
        return 'You\'re welcome! Feel free to ask if you have more questions about financial insights.';
    } else {
        return 'I understand you\'re interested in financial insights. Could you please specify which economic indicator or market trend you\'d like information about?';
    }
}
