document.addEventListener("DOMContentLoaded", () => {
  const WELCOME_MESSAGE = "Hi! Welcome to Smart Mall. How can I help you today?";
  const SUGGESTED_QUESTIONS = [
    "Find clothing stores",
    "Show today's offers",
    "Where is the food court?",
    "What are the mall timings?",
    "Where can I park?",
    "Find electronics stores"
  ];

  const chatLauncher = document.getElementById("chatLauncher");
  const chatWindow = document.getElementById("chatWindow");
  const closeChatBtn = document.getElementById("closeChatBtn");
  const resetChatBtn = document.getElementById("resetChatBtn");
  const chatMessages = document.getElementById("chatMessages");
  const quickChips = document.getElementById("quickChips");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatSendBtn = document.getElementById("chatSendBtn");

  let isOpen = false;
  let isLoading = false;
  // Stores API conversation turns: { role: 'user' | 'model', text: string }
  let conversationHistory = [];

  function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  /**
   * Safely format AI markdown-like text (bold + bullet lists) without XSS risk
   */
  function formatSafeHtml(rawText) {
    const escaped = String(rawText)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

    const lines = escaped.split(/\r?\n/);
    const htmlParts = [];
    let inList = false;

    const applyInline = (line) =>
      line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    for (const line of lines) {
      const trimmed = line.trim();
      const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);

      if (bulletMatch) {
        if (!inList) {
          htmlParts.push("<ul>");
          inList = true;
        }
        htmlParts.push(`<li>${applyInline(bulletMatch[1])}</li>`);
      } else {
        if (inList) {
          htmlParts.push("</ul>");
          inList = false;
        }
        if (trimmed) {
          htmlParts.push(`<p>${applyInline(trimmed)}</p>`);
        }
      }
    }

    if (inList) {
      htmlParts.push("</ul>");
    }

    return htmlParts.join("") || `<p>${escaped}</p>`;
  }

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function appendMessage(sender, text, options = {}) {
    const row = document.createElement("div");
    row.className = `message-row ${sender}`;
    if (options.isError) {
      row.classList.add("is-error");
    }

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    if (sender === "bot") {
      bubble.innerHTML = formatSafeHtml(text);
    } else {
      bubble.textContent = text;
    }

    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = getCurrentTime();

    row.appendChild(bubble);
    row.appendChild(time);
    chatMessages.appendChild(row);
    scrollToBottom();
  }

  function showTypingIndicator() {
    const row = document.createElement("div");
    row.className = "message-row bot";
    row.id = "typingIndicator";

    const bubble = document.createElement("div");
    bubble.className = "bubble typing-bubble";
    bubble.setAttribute("aria-label", "Smart Mall AI is typing");
    bubble.innerHTML = `
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    `;

    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    document.getElementById("typingIndicator")?.remove();
  }

  function setLoadingState(loading) {
    isLoading = loading;
    chatInput.disabled = loading;
    chatSendBtn.disabled = loading;
    quickChips.querySelectorAll(".quick-chip").forEach((chip) => {
      chip.disabled = loading;
    });
  }

  function renderQuickQuestions() {
    quickChips.innerHTML = "";
    SUGGESTED_QUESTIONS.forEach((question) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip";
      btn.textContent = question;
      btn.addEventListener("click", () => sendMessage(question));
      quickChips.appendChild(btn);
    });
  }

  function initConversation() {
    conversationHistory = [];
    chatMessages.innerHTML = "";
    appendMessage("bot", WELCOME_MESSAGE);
    renderQuickQuestions();
  }

  function openChat() {
    isOpen = true;
    chatWindow.classList.add("is-open");
    chatWindow.setAttribute("aria-hidden", "false");
    chatLauncher.classList.add("is-open");
    chatLauncher.setAttribute("aria-expanded", "true");
    setTimeout(() => chatInput.focus(), 200);
  }

  function closeChat() {
    isOpen = false;
    chatWindow.classList.remove("is-open");
    chatWindow.setAttribute("aria-hidden", "true");
    chatLauncher.classList.remove("is-open");
    chatLauncher.setAttribute("aria-expanded", "false");
  }

  function toggleChat() {
    if (isOpen) {
      closeChat();
    } else {
      openChat();
    }
  }

  async function sendMessage(rawMessage) {
    const message = String(rawMessage || "").trim();
    if (!message || isLoading) return;

    appendMessage("user", message);
    chatInput.value = "";
    setLoadingState(true);
    showTypingIndicator();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: conversationHistory
        })
      });

      const data = await res.json().catch(() => ({}));
      removeTypingIndicator();

      if (!res.ok) {
        throw new Error(data.error || "Unable to get a response right now.");
      }

      const reply = data.reply || "Sorry, I don't have that information right now. Please contact mall support.";
      appendMessage("bot", reply);

      // Keep context for follow-up questions
      conversationHistory.push({ role: "user", text: message });
      conversationHistory.push({ role: "model", text: reply });
    } catch (error) {
      removeTypingIndicator();
      appendMessage(
        "bot",
        error.message || "Something went wrong. Please try again or contact mall support.",
        { isError: true }
      );
    } finally {
      setLoadingState(false);
      if (isOpen) chatInput.focus();
    }
  }

  // Event Listeners
  chatLauncher.addEventListener("click", toggleChat);
  closeChatBtn.addEventListener("click", closeChat);
  resetChatBtn.addEventListener("click", () => {
    if (!isLoading) initConversation();
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(chatInput.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      closeChat();
    }
  });

  // Expose helper for page buttons
  window.SmartMallChat = {
    open: openChat,
    openAndAsk: (prompt) => {
      openChat();
      if (prompt) sendMessage(prompt);
    }
  };

  initConversation();
});
