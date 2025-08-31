import Chat from './components/Chat';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-semibold text-[var(--text)] text-center">
            CatGPT
          </h1>
        </div>
      </header>

      {/* Main chat area */}
      <main className="flex-1 flex flex-col">
        <Chat />
      </main>
    </div>
  );
}
