<p align="center"><img src="docs/images/banner.svg" alt="Floaty - a little personality for your login screen" width="100%"></p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/Animation-Pure_CSS-8b78dc?style=for-the-badge&logo=css&logoColor=white">
</p>

<p align="center">
  <b>A login screen doesn't have to be boring.</b><br>
  <a href="#-meet-the-reactions">Reactions</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-deploy">Deploy</a> ·
  <a href="#-roadmap">Roadmap</a>
</p>

<p align="center"><img src="docs/images/login.jpg" alt="Floaty login screen" width="90%"></p>

## ✨ Features

| | |
|---|---|
| ☁️ **Reactive mascot** | Changes face as you focus, type and reveal your password |
| 💬 **Speech bubbles** | Little messages that follow the mood |
| 🔁 **Sign in and sign up** | Switch between both forms on one screen |
| 🎈 **Ambient motion** | Bobbing mascot, drifting notes and pulsing sparkles |
| 📱 **Responsive** | Adapts from desktop to small phones |
| 🧘 **Reduced motion** | Respects the `prefers-reduced-motion` setting |

> [!NOTE]
> Floaty is a **front-end UI project**. The form does not send, check or store any credentials.

## 👀 Meet the reactions

| You do this | Floaty's state |
|---|---|
| Nothing yet | `idle` |
| Focus the email field | `email` |
| Type your email | `email-typing` |
| Focus the password field | `password` · "not looking! ♡" |
| Type your password | `password-typing` · "I see nothing..." |
| Press **Show** | `peek` · "just a peek 👀" |
| Press **Hide** | `innocent` · "who, me? ☁" |

| Typing a password | Caught peeking |
|---|---|
| ![Floaty looking away while a password is typed](docs/images/password.jpg) | ![Floaty peeking at a visible password](docs/images/peek.jpg) |

## 📸 More screens

| Create account | Mobile |
|---|---|
| <img src="docs/images/register.jpg" alt="Create account form" width="600"> | <img src="docs/images/mobile.jpg" alt="Mobile layout" width="230"> |

## 🚀 Quick start

You need a current [Node.js](https://nodejs.org/) LTS release and npm.

```bash
git clone https://github.com/debankurmallick-4i7i/Floaty.git
cd Floaty
npm install
npm run dev
```

Open the URL that Vite prints. The app is served under the `/Floaty/` path.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and publish `dist/` to GitHub Pages |

## 🌍 Deploy

The project is configured for GitHub Pages (`base: '/Floaty/'` in `vite.config.ts`).

```bash
npm run deploy
```

Then, in the repository's **Settings → Pages**, publish from the `gh-pages` branch.
If you rename the repository, update `base` to match.

## 🗂️ Project structure

```
Floaty/
├── src/
│   ├── App.tsx       # layout, form and mascot state
│   ├── App.css       # mascot, reactions and animations
│   ├── index.css
│   └── main.tsx
├── public/
└── vite.config.ts
```

## 🗺️ Roadmap

- [x] Animated mascot
- [x] Reactions to input fields and password visibility
- [x] Responsive login and sign-up layout
- [ ] Floating mini characters
- [ ] Live date and time
- [ ] Success and error reactions
- [ ] Easy theming

## 👤 Author

**Debankur Mallick** · [@debankurmallick-4i7i](https://github.com/debankurmallick-4i7i)

## 📄 License

[MIT](LICENSE) © 2026 Debankur Mallick
