document.addEventListener('DOMContentLoaded', () => {
    console.log("Welcome to FinXpert Index Page!");

    // Get chatbot-related elements
    const chatbotIcon = document.getElementById('chatbotIcon');
    const chatbotPopup = document.getElementById('chatbotPopup');
    const closeChatbot = document.getElementById('closeChatbot');
    const sendChatButton = document.getElementById('sendChat');
    const chatInput = document.getElementById('chatInput');
    const chatHistory = document.getElementById('chatHistory');
    // Optional: Container to render visualization if needed
    const graphDiv = document.getElementById('graphDiv');

    // Toggle the chatbot popup when the chatbot icon is clicked
    chatbotIcon.addEventListener('click', () => {
        chatbotPopup.classList.toggle('hidden');
    });

    // Close the chatbot popup when the close button is clicked
    closeChatbot.addEventListener('click', () => {
        chatbotPopup.classList.add('hidden');
    });

    // Function to append a message to the chat history
    function appendMessage(senderClass, message) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add(senderClass);
        msgDiv.textContent = message;
        chatHistory.appendChild(msgDiv);
        // Auto-scroll to bottom
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    // Function to send the chat query to the backend
    async function sendChatQuery() {
        const query = chatInput.value.trim();
        if (!query) {
            alert("Please enter a query.");
            return;
        }
        // Append user's message to chat history
        appendMessage('userMessage', query);
        chatInput.value = '';

        try {
            const response = await fetch('http://localhost:5000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: query })
            });
            const data = await response.json();
            // Append bot's text response to chat history
            appendMessage('botMessage', data.text_response);
            
            // If visualization data is returned, render it using Plotly
            if (data.visualization && graphDiv) {
                Plotly.react('graphDiv', data.visualization.data, data.visualization.layout);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            appendMessage('botMessage', "Error: Could not fetch response.");
        }
    }

    // Event listener for the Send button
    sendChatButton.addEventListener('click', sendChatQuery);

    // Also send query on Enter keypress within the input field
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatQuery();
        }
    });
});
