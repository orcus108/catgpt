import { useState, useRef, useEffect } from 'react';
import Message from './Message';
import { streamMeows, getRandomMeowCount } from '../lib/meow';

interface ChatMessage {
  id: string;
  role: 'user' | 'cat';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isStreaming) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmedInput,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsStreaming(true);

    // Add empty cat message
    const catMessageId = (Date.now() + 1).toString();
    const catMessage: ChatMessage = {
      id: catMessageId,
      role: 'cat',
      content: '',
    };

    setMessages(prev => [...prev, catMessage]);

    // Stream cat reply
    const meowCount = getRandomMeowCount();
    let currentContent = '';

    streamMeows(
      meowCount,
      (token) => {
        currentContent += (currentContent ? ' ' : '') + token;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === catMessageId 
              ? { ...msg, content: currentContent }
              : msg
          )
        );
      },
      () => {
        setIsStreaming(false);
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {messages.length === 0 ? (
        // Landing page layout - centered input
        <div className="flex-1 flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="max-w-4xl mx-auto px-4 w-full">
            <div className="flex gap-3">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 resize-none rounded-lg border border-[var(--border)] bg-[var(--panel)] text-[var(--text)] placeholder-[var(--muted)] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                rows={1}
                disabled={isStreaming}
                aria-label="Chat input"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isStreaming}
                className="px-6 py-3 bg-[var(--text)] text-[var(--bg)] rounded-lg font-medium hover:bg-[var(--muted)] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[var(--text)] focus:ring-offset-2 focus:ring-offset-[var(--bg)] transition-colors"
                aria-label="Send message"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Chat layout - messages + input at bottom
        <>
          {/* Chat messages area */}
          <div className="h-[calc(100vh-200px)] overflow-y-auto py-6 pb-0">
            <div className="max-w-4xl mx-auto px-4 space-y-4">
              {messages.map((message) => (
                <Message
                  key={message.id}
                  role={message.role}
                  content={message.content}
                />
              ))}
              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Input area - fixed at bottom */}
          <div className="border-t border-[var(--border)] p-4 bg-[var(--bg)]">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-3">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="flex-1 resize-none rounded-lg border border-[var(--border)] bg-[var(--panel)] text-[var(--text)] placeholder-[var(--muted)] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  rows={1}
                  disabled={isStreaming}
                  aria-label="Chat input"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isStreaming}
                  className="px-6 py-3 bg-[var(--text)] text-[var(--bg)] rounded-lg font-medium hover:bg-[var(--muted)] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[var(--text)] focus:ring-offset-2 focus:ring-offset-[var(--bg)] transition-colors"
                  aria-label="Send message"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
