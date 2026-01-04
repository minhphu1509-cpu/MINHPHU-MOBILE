document.addEventListener('DOMContentLoaded', () => {
    // Chatbot Logic
    const chatBtn = document.getElementById('chatbot-btn');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    if (closeChat) {
        closeChat.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('msg', sender);
        div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;
        
        addMessage(text, 'user');
        chatInput.value = '';

        // Simulate AI Response
        setTimeout(() => {
            const responses = [
                "Cảm ơn bạn đã nhắn tin cho Minh Phu1 Mobile! Chúng tôi sẽ phản hồi sớm nhất.",
                "Bạn đang quan tâm đến mẫu iPhone nào?",
                "Shop có hỗ trợ trả góp qua thẻ tín dụng ạ.",
                "Địa chỉ shop tại 06 Nguyễn Bính, P Vĩ Dạ, Tp Huế."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'ai');
        }, 1000);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // Simple Fade In Animation for Cards
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});