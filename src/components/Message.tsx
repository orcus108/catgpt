interface MessageProps {
  role: 'user' | 'cat';
  content: string;
}

export default function Message({ role, content }: MessageProps) {
  const isUser = role === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? 'bg-[var(--text)] text-[var(--bg)]'
            : 'bg-[var(--panel)] border border-[var(--border)] text-[var(--text)]'
        }`}
      >
        <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {content}
        </div>
      </div>
    </div>
  );
}
