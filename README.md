🧟‍♂️ Stranger Things – Vecna Spotlight Hero (React + Vite)

This project is a cinematic Stranger Things hero section built using React and Vite.
It features a Vecna reveal effect where moving the mouse (arrow) reveals Vecna through a spotlight-style mask, just like in viral Instagram reels.

🔥 Features

🎬 Full-screen cinematic hero section

🖱️ Mouse-based spotlight reveal

😈 Vecna appears only under the cursor

🌑 Dark Stranger Things background

⚡ Fast development using Vite + React

📱 Responsive (desktop supported by default)

🛠️ Tech Stack

React – UI components

Vite – Fast development server

CSS Mask / Radial Gradient – Spotlight effect

JavaScript (useEffect + useRef) – Mouse tracking

📁 Project Structure
spotlight-app
 ├─ src
 │  ├─ components
 │  │  ├─ VecnaHero.jsx
 │  │  └─ VecnaHero.css
 │  ├─ assets
 │  │  ├─ normal.jpg   (dark background image)
 │  │  └─ vecna.jpg    (Vecna image)
 │  ├─ App.jsx
 │  ├─ main.jsx
 │  └─ index.css
 ├─ package.json
 └─ README.md

🖼️ Images Used

You must add two images:

normal.jpg

A dark Stranger Things background

vecna.jpg

Vecna face image (HD recommended)

📍 Place them inside:

src/assets/

▶️ How the Effect Works (Simple Explanation)

The page loads with a normal dark background

A second layer contains the Vecna image

When you move the mouse:

Mouse position is tracked using JavaScript

CSS radial-gradient mask follows the cursor

Only that circular area becomes visible

When the mouse leaves:

Vecna disappears again

👉 This creates the spotlight / horror reveal effect.

⚙️ Installation & Execution
1️⃣ Install Node.js

Download and install Node.js (LTS):
https://nodejs.org

2️⃣ Create & Open Project
npm create vite@latest spotlight-app
cd spotlight-app
npm install


Choose:

Framework → React

Variant → JavaScript

3️⃣ Add Files

Add the provided component files:

VecnaHero.jsx

VecnaHero.css

Images in src/assets/

4️⃣ Update App.jsx
import VecnaHero from "./components/VecnaHero";

function App() {
  return <VecnaHero />;
}

export default App;

5️⃣ Run the Project
npm run dev


Open in browser:

http://localhost:5173

🎯 Customization
🔦 Increase spotlight size

In VecnaHero.css:

circle 300px at var(--x) var(--y)


Increase 300px → bigger visible area.

🎨 Change mood

Red glow → horror

Blue glow → sci-fi

Purple glow → Upside Down vibe

🚀 Future Enhancements (Optional)

🩸 Animated red veins

👁 Glowing Vecna eyes

🎵 Background horror sound

🎥 Video background instead of image

📱 Touch support for mobile

🎬 Netflix-style navbar

📌 Learning Outcome

By building this project, you learn:

React component structure

Mouse tracking using useEffect

CSS masking techniques

Real-world UI animation concepts

How viral UI reels are built

❤️ Credits

Inspired by Stranger Things UI concepts and cinematic web effects.