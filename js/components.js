const BASE = window.BASE_PATH || '';

const NAV = `
<nav class="navbar navbar-expand-lg navbar-light bg-white">
  <div class="container-fluid px-4">
    <a class="navbar-brand" href="${BASE}index.html"><img src="${BASE}img/logoigi.png" alt="Yga Gregoria"></a>
    <button class="navbar-toggler border-0 d-lg-none" id="fs-menu-open" type="button" aria-label="Open menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="${BASE}index.html">Projects</a></li>
        <li class="nav-item"><a class="nav-link" href="${BASE}photography.html">Photography</a></li>
        <li class="nav-item"><a class="nav-link" href="${BASE}contact.html">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>`;

const FS_MENU = `
<div class="fs-menu" id="fs-menu">
  <button class="fs-close" id="fs-menu-close" aria-label="Close">&times;</button>
  <a href="${BASE}index.html">Projects</a>
  <a href="${BASE}photography.html">Photography</a>
  <a href="${BASE}contact.html">Contact</a>
</div>`;

const FOOTER = `
<footer class="bg-white py-5 text-center">
  <div class="mb-5" id="footer-socials">
    <a href="${BASE}contact.html" class="text-dark text-decoration-none nav-link" style="display:inline;">Contact me</a>
  </div>
  <p class="mb-0 small text-muted">Copyright &copy; 2026 by Iga Gregorkiewicz</p>
  <p class="mt-2 small text-muted">
    <a href="${BASE}impressum.html" class="text-muted text-decoration-none me-3">Impressum</a>
    <a href="${BASE}datenschutz.html" class="text-muted text-decoration-none">Datenschutz</a>
  </p>
</footer>`;

document.getElementById('nav-placeholder').innerHTML = NAV;
document.getElementById('footer-placeholder').innerHTML = FOOTER;
document.body.insertAdjacentHTML('beforeend', FS_MENU);

// load marked.js for markdown rendering (self-hosted)
const markedScript = document.createElement('script');
markedScript.src = (window.BASE_PATH || '') + 'vendor/marked.min.js';
document.head.appendChild(markedScript);

// --- AI Chat Widget ---
const CHAT_HTML = `
<div id="chat-widget">
  <button id="chat-toggle" aria-label="Chat with AI">
    <svg id="chat-icon-open" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"/>
    </svg>
    <span id="chat-toggle-label">Chat with Spark</span>
    <svg id="chat-icon-close" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:none">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
    </svg>
  </button>
  <div id="chat-box">
    <div id="chat-header">
      <div id="chat-avatar"><i class="fa-solid fa-burst"></i></div>
      <div>
        <div id="chat-header-name">Spark</div>
        <div id="chat-header-sub">Yga's AI Assistant</div>
      </div>
      <button id="chat-header-close" aria-label="Close">&times;</button>
    </div>
    <div id="chat-messages">
      <div class="chat-msg assistant">Hi, I'm Spark, Yga's AI Assistant! You may know her as Yga — her full name is Iga Gregorkiewicz. Ask me anything about her experience, projects, skills, or who she is beyond work. Where would you like to start?</div>
      <div id="chat-suggestions">
        <button class="chat-suggestion">What has she built?</button>
        <button class="chat-suggestion">Is she more PM or engineer?</button>
        <button class="chat-suggestion">Has she worked with AI?</button>
        <button class="chat-suggestion">What makes her stand out?</button>
        <button class="chat-suggestion">Who is she beyond work?</button>
      </div>
    </div>
    <div id="chat-input-row">
      <input id="chat-input" type="text" placeholder="Ask a question..." autocomplete="off" />
      <button id="chat-send">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/>
        </svg>
      </button>
    </div>
  </div>
</div>`;

document.body.insertAdjacentHTML('beforeend', CHAT_HTML);

(function () {
  const toggle = document.getElementById('chat-toggle');
  const box = document.getElementById('chat-box');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const messages = document.getElementById('chat-messages');
  const iconOpen = document.getElementById('chat-icon-open');
  const iconClose = document.getElementById('chat-icon-close');
  const toggleLabel = document.getElementById('chat-toggle-label');
  const headerClose = document.getElementById('chat-header-close');
  const history = [];

  headerClose.addEventListener('click', () => {
    box.classList.remove('open');
    setToggleOpen(false);
  });

  function setToggleOpen(open) {
    iconOpen.style.display = open ? 'none' : 'inline';
    iconClose.style.display = open ? 'inline' : 'none';
    toggleLabel.style.display = open ? 'none' : 'inline';
  }

  function openChat() {
    if (window.innerWidth <= 575) {
      window.location.href = (window.BASE_PATH || '') + 'chat.html';
      return;
    }
    box.classList.add('open');
    setToggleOpen(true);
    input.focus();
  }
  window.openChat = openChat;

  toggle.addEventListener('click', () => {
    if (window.innerWidth <= 575) {
      window.location.href = (window.BASE_PATH || '') + 'chat.html';
      return;
    }
    const open = box.classList.toggle('open');
    setToggleOpen(open);
    if (open) input.focus();
  });

  document.querySelectorAll('.chat-suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      document.getElementById('chat-suggestions')?.remove();
      send();
    });
  });

  function renderMarkdown(text) {
    if (typeof marked === 'undefined') return text;
    return marked.parse(text);
  }

  function addMessage(role, text) {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    if (role === 'assistant') {
      div.innerHTML = renderMarkdown(text);
    } else {
      div.textContent = text;
    }
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  async function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendBtn.disabled = true;

    addMessage('user', text);
    history.push({ role: 'user', content: text });

    const bubble = addMessage('assistant', '');
    bubble.classList.add('typing');

    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok) {
        const data = await res.json();
        bubble.textContent = data.error || 'Something went wrong.';
        bubble.classList.remove('typing');
        sendBtn.disabled = false;
        input.focus();
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split('\n');
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6);
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.text) {
              reply += parsed.text;
              bubble.innerHTML = renderMarkdown(reply);
              messages.scrollTop = messages.scrollHeight;
            }
            if (parsed.error) bubble.textContent = parsed.error;
          } catch {}
        }
      }

      bubble.classList.remove('typing');
      history.push({ role: 'assistant', content: reply });
    } catch {
      bubble.textContent = 'Connection error. Please try again.';
      bubble.classList.remove('typing');
    }

    sendBtn.disabled = false;
    input.focus();
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

  // Keep chat box height in sync with visual viewport (handles keyboard on iOS/Android)
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      if (window.innerWidth <= 575) {
        box.style.height = window.visualViewport.height + 'px';
      }
    });
  }
})();

document.getElementById('fs-menu-open').addEventListener('click', () => {
  document.getElementById('fs-menu').classList.add('open');
});
document.getElementById('fs-menu-close').addEventListener('click', () => {
  document.getElementById('fs-menu').classList.remove('open');
});
