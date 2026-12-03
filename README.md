🎮 Grid Clash

Grid Clash is a modern, interactive Tic-Tac-Toe game built with React.js, featuring multiple play modes, smart CPU logic, sound effects, and a polished, responsive UI.

🔗 Live Demo: https://grid-clash-nine.vercel.app

📦 GitHub Repo: https://github.com/FOLADAVE/grid-clash

📱 Mobile app (React Native / Expo): see [`mobile/README.md`](mobile/README.md) for how to run it on Android and build an installable APK with EAS.

The website's **Download for Android** button takes its URL from `src/config.js`. Update that value after each EAS build (artifact links expire), or point it at a permanent GitHub Release asset.

✨ Features

🧑‍🤝‍🧑 Player vs Player mode

🤖 Player vs CPU mode with three levels, including an unbeatable minimax "Hard" mode

🎚️ Adjustable CPU difficulty

🧮 Live scoreboard that tracks wins

🔄 Turn indicator with visual feedback

🏆 Winner & draw modal with celebration effects

🔊 Sound effects for moves, wins, and draws

📱 Fully responsive design (desktop & mobile)

🎨 Redesigned UI: SVG marks drawn on placement, winning-line highlight, sound toggle, and keyboard-accessible board

🛠️ Tech Stack

React.js

JavaScript (ES6+)

CSS (custom styling & animations)

React Hooks (useState, useEffect, useRef)

Vercel (deployment)

GitHub (version control)

🎯 Design Decisions

Component-based architecture
Each part of the game (board, scoreboard, indicator, modals) is isolated into reusable components for clarity and scalability.

Smart CPU logic
The CPU prioritizes winning moves and blocks the player when necessary, making gameplay more challenging than random moves.

Responsive-first UI
Layouts adapt smoothly to smaller screens without sacrificing usability or visual appeal.

Subtle animations & sound effects
Enhances user experience without overwhelming gameplay.

Clean state management
Game state, turns, scores, and modes are handled efficiently using React hooks.
📌 Future Improvements

🔥 Advanced CPU (Minimax algorithm)

🧠 Difficulty progression

🌍 Online multiplayer

🎨 Theme customization

🧾 Game history tracking

👨‍💻 Author

Folarin Obajenihi
Frontend Developer (React.js)

LinkedIn: [https://linkedin.com/in/your-profile]([https://www.linkedin.com/in/folarin-obajenihi-b49a93384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app](https://www.linkedin.com/in/folarin-obajenihi-b49a93384))

GitHub: https://github.com/FOLADAVE

⭐ Acknowledgements

Built as a hands-on project to improve React skills, UI design, and game logic implementation.
