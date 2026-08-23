# J.C Arpon - Portfolio

A minimalist, highly interactive personal portfolio built with modern web technologies, focusing on smooth animations, dynamic thematic design, and vertical slice architecture.

## 🚀 Tech Stack
- **Framework:** React 19 + Vite 8
- **Language:** TypeScript 5.7
- **Styling:** Tailwind CSS v4 + Custom Vanilla CSS (Design Tokens)
- **Architecture:** Vertical Slice Architecture (Feature Modules)

## ✨ Features
- **Dynamic Theme Toggling**: Seamless light/dark mode transitions built using custom design tokens and CSS variables.
- **Micro-interactions**: Hover states, custom typing effects (`useTypingEffect`), and animated stat counters (`useCountUp`).
- **Scroll Animations**: Smooth viewport-triggered animations using the Intersection Observer API (`useInView`).
- **Feature-Sliced Architecture**: Highly modular structure splitting core UI components (Home, About, Contact) from shared generic utilities.

## 📁 Project Structure

```
src/
├── features/
│   ├── about/       # Timeline, Projects, Stack, Certifications
│   ├── contact/     # Contact links and details
│   └── home/        # Hero section and high-level stats
├── shared/
│   ├── components/  # Reusable UI (Header, StatCard, Section, etc.)
│   ├── hooks/       # Custom React hooks (useInView, usePathRouter, etc.)
│   ├── theme/       # Dark/Light theme design tokens
│   └── utils/       # Helper functions
├── App.tsx          # Main orchestrator and layout shell
└── main.tsx         # React DOM entrypoint
```

## 🛠️ Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jace54321/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:8443` (or the port specified by Vite).

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 License
This project is open-source and available under the MIT License.
