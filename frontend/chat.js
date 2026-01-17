document.addEventListener('DOMContentLoaded', () => {
    const chatHistory = document.getElementById('chatHistory');
    const chatInput = document.getElementById('chatInput');
    const sendChatButton = document.getElementById('sendChat');
    const voiceChatButton = document.getElementById('voiceChat');
    const graphDiv = document.getElementById('graphDiv');

    // Speech Recognition API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    // Function to append a message to the chat history
    function appendMessage(sender, message) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add(sender);
        msgDiv.textContent = message;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    // Function to send chat query to the backend
    async function sendChatQuery(query) {
        if (!query) return;

        appendMessage('userMessage', query);
        chatInput.value = '';

        try {
            const response = await fetch('http://localhost:5000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: query })
            });
            const data = await response.json();
            
            appendMessage('botMessage', data.text_response);
            speakText(data.text_response); // Speak out the chatbot response

            if (data.visualization && graphDiv) {
                Plotly.react('graphDiv', data.visualization.data, data.visualization.layout);
            }
        } catch (error) {
            appendMessage('botMessage', "Error: Could not fetch response.");
        }
    }

    // Event listener for text input send
    sendChatButton.addEventListener('click', () => sendChatQuery(chatInput.value.trim()));

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatQuery(chatInput.value.trim());
    });

    // Voice Recognition Start
    voiceChatButton.addEventListener('click', () => {
        recognition.start();
    });

    recognition.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        chatInput.value = speechResult;
        sendChatQuery(speechResult);
    };

    // Text-to-Speech (TTS) for bot responses
    function speakText(text) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-US";
        speechSynthesis.speak(speech);
    }
});
