# CatGPT 🐱

A minimal, ChatGPT-style webapp where you chat with a cat that responds only in "meow" variants with randomized casing.

## Features

- **Dark theme** with ChatGPT-like color palette
- **Mobile responsive** design
- **Streaming responses** - cat replies appear one "meow" at a time
- **No persistence** - chat resets when you close the tab
- **Minimal UI** - clean, focused chat experience

## Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (static site)

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd catgpt
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and create a new project
3. Import your GitHub repository
4. Vercel will automatically detect it's a Vite project and deploy
5. Your app will be live at `https://your-project.vercel.app`

### Manual Build

1. Build the project:
```bash
npm run build
```

2. The built files will be in the `dist` folder
3. Deploy the `dist` folder to any static hosting service

## How It Works

- **User messages** appear as green bubbles on the right
- **Cat replies** appear as dark gray bubbles on the left
- **Streaming effect** uses `requestAnimationFrame` for smooth animation
- **Meow generation** creates random casing variants (e.g., "meow", "MEOW", "mEoW")
- **Reply length** varies from 1-40 meows with weighted distribution

## Project Structure

```
src/
├── components/
│   ├── Chat.tsx          # Main chat component with state management
│   └── Message.tsx       # Individual message bubble component
├── lib/
│   └── meow.ts           # Meow generation and streaming utilities
├── App.tsx               # Main app component
├── main.tsx              # React entry point
└── index.css             # Tailwind + custom CSS variables
```

## Customization

The color scheme can be modified in `src/index.css` by changing the CSS variables:

```css
:root {
  --bg: #0b0f13;        /* Page background */
  --panel: #1f2937;     /* Message bubbles */
  --border: #374151;    /* Borders */
  --text: #e5e7eb;      /* Text color */
  --muted: #9ca3af;     /* Muted text */
  --accent: #10a37f;    /* Accent color (green) */
}
```

## License

MIT
