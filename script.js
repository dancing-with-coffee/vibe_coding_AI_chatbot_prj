// 전역 변수
let apiKey = localStorage.getItem('openai_api_key');
let conversationHistory = [];
let feedbackStats = {
    helpful: 0,
    notHelpful: 0,
    total: 0
};

// DOM 요소
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const settingsButton = document.getElementById('settingsButton');
const headerSettingsButton = document.getElementById('headerSettingsButton');
const apiKeyModal = new bootstrap.Modal(document.getElementById('apiKeyModal'));
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyButton = document.getElementById('saveApiKey');

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    loadFeedbackStats();
    checkApiKey();
    setupEventListeners();
});

// 이벤트 리스너 설정
function setupEventListeners() {
    // 메시지 전송
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // API 키 설정
    settingsButton.addEventListener('click', () => apiKeyModal.show());
    headerSettingsButton.addEventListener('click', () => apiKeyModal.show());
    saveApiKeyButton.addEventListener('click', saveApiKey);
    
    // API 키 입력 필드에서 Enter 키 처리
    apiKeyInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            saveApiKey();
        }
    });
}

// API 키 확인
function checkApiKey() {
    if (!apiKey) {
        showNotification('API 키를 설정해주세요. 헤더의 설정 버튼을 클릭하세요.', 'warning');
        updateApiKeyStatus(false);
    } else {
        updateApiKeyStatus(true);
    }
}

// API 키 저장
function saveApiKey() {
    const newApiKey = apiKeyInput.value.trim();
    if (!newApiKey) {
        showNotification('API 키를 입력해주세요.', 'error');
        return;
    }
    
    if (!newApiKey.startsWith('sk-')) {
        showNotification('올바른 OpenAI API 키 형식이 아닙니다.', 'error');
        return;
    }
    
    apiKey = newApiKey;
    localStorage.setItem('openai_api_key', apiKey);
    apiKeyModal.hide();
    apiKeyInput.value = '';
    updateApiKeyStatus(true);
    showNotification('API 키가 저장되었습니다!', 'success');
}

// 메시지 전송
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    
    if (!apiKey) {
        showNotification('API 키를 먼저 설정해주세요.', 'error');
        return;
    }
    
    // 사용자 메시지 추가
    addMessage(message, 'user');
    messageInput.value = '';
    sendButton.disabled = true;
    
    // 대화 히스토리에 추가
    conversationHistory.push({ role: 'user', content: message });
    
    // 로딩 표시
    const loadingElement = addLoadingIndicator();
    
    try {
        // OpenAI API 호출
        const response = await callOpenAI(message);
        
        // 로딩 제거
        loadingElement.remove();
        
        // 봇 응답 추가
        addMessage(response, 'bot');
        conversationHistory.push({ role: 'assistant', content: response });
        
    } catch (error) {
        loadingElement.remove();
        console.error('API 호출 오류:', error);
        addMessage('죄송합니다. 응답을 생성하는 중 오류가 발생했습니다. 다시 시도해주세요.', 'bot');
    } finally {
        sendButton.disabled = false;
        messageInput.focus();
    }
}

// OpenAI API 호출
async function callOpenAI(userMessage) {
    const systemPrompt = `당신은 직장인 자기계발러를 위한 AI 스터디 멘토입니다. 
다음 지침을 따라 답변해주세요:

1. **명확하고 실용적인 답변**: 복잡한 개념을 쉽게 설명하고, 실제 업무에 적용할 수 있는 예시를 제공
2. **단계별 설명**: 어려운 개념은 단계별로 나누어 설명
3. **코드 예시**: 프로그래밍 관련 질문에는 실행 가능한 코드 예시 제공
4. **실무 관점**: 이론뿐만 아니라 실제 업무에서 어떻게 활용되는지 설명
5. **친근하고 격려하는 톤**: 학습자의 동기를 유지할 수 있도록 격려

답변은 한국어로 작성하고, 필요시 영어 용어도 함께 표기하세요.`;

    const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-10), // 최근 10개 메시지만 포함
        { role: 'user', content: userMessage }
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-5-nano-2025-08-07', // gpt-5-nano-2025-08-07 대신 사용 가능한 모델
            messages: messages,
            max_tokens: 1000,
            temperature: 0.7,
            stream: true
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API 오류: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// 메시지 추가
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const time = new Date().toLocaleTimeString('ko-KR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <div class="message-text">${formatMessage(content)}</div>
            <div class="message-time">${time}</div>
            ${sender === 'bot' ? `
                <div class="feedback-buttons">
                    <button class="feedback-btn" onclick="giveFeedback(this, 'helpful')">
                        👍 도움됨
                    </button>
                    <button class="feedback-btn" onclick="giveFeedback(this, 'not-helpful')">
                        👎 도움안됨
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 메시지 포맷팅 (마크다운 지원)
function formatMessage(content) {
    // 코드 블록 처리
    content = content.replace(/```(\w+)?\n([\s\S]*?)```/g, function(match, lang, code) {
        return `<pre><code class="language-${lang || 'text'}">${escapeHtml(code)}</code></pre>`;
    });
    
    // 인라인 코드 처리
    content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // 줄바꿈 처리
    content = content.replace(/\n/g, '<br>');
    
    return content;
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 로딩 인디케이터 추가
function addLoadingIndicator() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message bot-message';
    loadingDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return loadingDiv;
}

// 피드백 처리
function giveFeedback(button, type) {
    // 이미 피드백을 준 경우 무시
    if (button.classList.contains('helpful') || button.classList.contains('not-helpful')) {
        return;
    }
    
    // 버튼 상태 변경
    button.classList.add(type);
    button.disabled = true;
    
    // 다른 피드백 버튼 비활성화
    const feedbackButtons = button.parentElement.querySelectorAll('.feedback-btn');
    feedbackButtons.forEach(btn => {
        if (btn !== button) {
            btn.disabled = true;
            btn.style.opacity = '0.5';
        }
    });
    
    // 통계 업데이트
    feedbackStats[type === 'helpful' ? 'helpful' : 'notHelpful']++;
    feedbackStats.total++;
    saveFeedbackStats();
    
    // 성공률 계산
    const helpfulRate = (feedbackStats.helpful / feedbackStats.total * 100).toFixed(1);
    console.log(`Helpful Rate: ${helpfulRate}% (${feedbackStats.helpful}/${feedbackStats.total})`);
}

// 피드백 통계 저장
function saveFeedbackStats() {
    localStorage.setItem('feedback_stats', JSON.stringify(feedbackStats));
}

// 피드백 통계 로드
function loadFeedbackStats() {
    const saved = localStorage.getItem('feedback_stats');
    if (saved) {
        feedbackStats = JSON.parse(saved);
    }
}

// API 키 상태 업데이트
function updateApiKeyStatus(isSet) {
    const infoText = document.querySelector('.chat-input-area small');
    if (infoText) {
        if (isSet) {
            infoText.innerHTML = '<i class="fas fa-check-circle text-success"></i> API 키가 설정되었습니다. 질문을 입력하세요!';
        } else {
            infoText.innerHTML = '<i class="fas fa-info-circle"></i> API 키를 설정해야 합니다. 헤더의 설정 버튼을 클릭하세요.';
        }
    }
    
    // 헤더 설정 버튼 스타일 업데이트
    if (headerSettingsButton) {
        if (isSet) {
            headerSettingsButton.className = 'btn btn-success btn-sm';
            headerSettingsButton.innerHTML = '<i class="fas fa-check me-1"></i>설정됨';
        } else {
            headerSettingsButton.className = 'btn btn-light btn-sm';
            headerSettingsButton.innerHTML = '<i class="fas fa-cog me-1"></i>설정';
        }
    }
}

// 알림 표시
function showNotification(message, type = 'info') {
    // 간단한 토스트 알림 구현
    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'error' ? 'danger' : type} position-fixed`;
    toast.style.cssText = 'top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999; min-width: 300px;';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 성능 모니터링 (개발용)
function logPerformanceMetrics() {
    const helpfulRate = feedbackStats.total > 0 ? (feedbackStats.helpful / feedbackStats.total * 100).toFixed(1) : 0;
    console.log('=== 성능 지표 ===');
    console.log(`Helpful Rate: ${helpfulRate}%`);
    console.log(`총 답변 수: ${feedbackStats.total}`);
    console.log(`도움됨: ${feedbackStats.helpful}`);
    console.log(`도움안됨: ${feedbackStats.notHelpful}`);
}

// 개발자 도구에서 성능 지표 확인 가능하도록 전역 함수로 노출
window.logPerformanceMetrics = logPerformanceMetrics;
