
import { useEffect, useRef, useState } from "react";

const suggestedQuestions = [
  "What AI chatbot services do you offer?",
  "Tell me about your projects.",
  "What technologies do you use?",
  "How can I contact you?",
];

const welcomeMessage = {
  role: "assistant",
  text: "Hi! I’m your portfolio assistant. Ask me about services, projects, or technologies.",
};

function SparkIcon() {
  return <span aria-hidden="true" className="chat-spark">✳</span>;
}

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Stores Gemini's conversation ID
  const [conversationId, setConversationId] = useState(null);

  // Prevents duplicate requests
  const sendingRef = useRef(false);

  const messageListRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop =
        messageListRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  async function sendMessage(message) {
    const text = message.trim();

    if (!text || sendingRef.current) return;

    sendingRef.current = true;

    setMessages((current) => [
      ...current,
      { role: "user", text },
    ]);

    setDraft("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "/.netlify/functions/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text,
            conversationId,
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error || "The assistant could not respond."
        );
      }

      if (
        typeof result.reply !== "string" ||
        !result.reply.trim()
      ) {
        throw new Error(
          "The assistant returned an empty response."
        );
      }

      // Save Gemini's conversation ID
      if (result.conversationId) {
        setConversationId(result.conversationId);
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: result.reply,
        },
      ]);

    } catch (requestError) {
      setError(
        requestError.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      sendingRef.current = false;
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(draft);
  }

  function handleKeyDown(event) {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      sendMessage(draft);
    }
  }

  function startNewConversation() {
    if (sendingRef.current) return;

    setMessages([welcomeMessage]);
    setConversationId(null);
    setDraft("");
    setError("");
  }

  return (
    <div className="chat-widget">

      {isOpen && (
        <section
          className="chat-panel"
          aria-label="Portfolio assistant"
        >

          <header className="chat-header">

            <div className="chat-header-person">
              <span className="chat-avatar">
                <SparkIcon />
              </span>

              <div>
                <h2>Portfolio assistant</h2>
                <span><i /> Here to help</span>
              </div>
            </div>

            <div className="chat-header-actions">

              <button
                className="chat-icon-button"
                type="button"
                onClick={startNewConversation}
                aria-label="Start a new conversation"
                title="New conversation"
                disabled={isLoading}
              >
                ↻
              </button>

              <button
                className="chat-icon-button"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                ×
              </button>

            </div>
          </header>

          <div
            className="chat-messages"
            ref={messageListRef}
            aria-live="polite"
          >

            {messages.map((item, index) => (
              <div
                className={`chat-message ${
                  item.role === "user"
                    ? "message-user"
                    : "message-assistant"
                }`}
                key={`${item.role}-${index}`}
              >

                {item.role === "assistant" && (
                  <span className="message-avatar">
                    <SparkIcon />
                  </span>
                )}

                <p>{item.text}</p>

              </div>
            ))}

            {messages.length === 1 && (
              <div className="suggested-questions">

                <span>Try asking</span>

                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    disabled={isLoading}
                  >
                    {question} <span>↗</span>
                  </button>
                ))}

              </div>
            )}

            {isLoading && (
              <div className="chat-message message-assistant">

                <span className="message-avatar">
                  <SparkIcon />
                </span>

                <p
                  className="typing-indicator"
                  aria-label="Assistant is typing"
                >
                  <i /><i /><i />
                </p>

              </div>
            )}

            {error && (
              <p className="chat-error" role="alert">
                {error}
              </p>
            )}

          </div>

          <form
            className="chat-composer"
            onSubmit={handleSubmit}
          >

            <label
              className="visually-hidden"
              htmlFor="chat-input"
            >
              Ask about this portfolio
            </label>

            <input
              id="chat-input"
              ref={inputRef}
              type="text"
              placeholder="Ask about my work..."
              value={draft}
              onChange={(event) =>
                setDraft(event.target.value)
              }
              onKeyDown={handleKeyDown}
              maxLength={1500}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !draft.trim()}
              aria-label="Send message"
            >
              ↑
            </button>

          </form>

          <p className="chat-footnote">
            Enter to send · Answers use portfolio details
          </p>

        </section>
      )}

      <button
        className={`chat-launcher ${
          isOpen ? "launcher-open" : ""
        }`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          isOpen
            ? "Close portfolio assistant"
            : "Open portfolio assistant"
        }
        aria-expanded={isOpen}
      >

        {isOpen ? (
          <span className="launcher-close">×</span>
        ) : (
          <>
            <SparkIcon />
            <span>Ask me anything</span>
          </>
        )}

      </button>

    </div>
  );
}

export default ChatWidget;
