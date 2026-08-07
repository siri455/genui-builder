# GenUI Builder 🚀

GenUI Builder is a dynamic web application that generates rich, fully interactive user interfaces from natural language prompts. It supports both **Online AI mode** (via Gemini API) and a **100% Client-Side Offline Mode** (no API or cloud services required).

---

## 🛠️ Getting Started & Local Installation

Follow these steps to run **GenUI Builder** on your local machine:

### 1. Install Node.js
Download and install the latest LTS/stable version of Node.js from:
👉 **[https://nodejs.org/en/download](https://nodejs.org/en/download)**

### 2. Install Project Dependencies
Open your terminal in the root folder of the project and run:
```bash
npm install
```

### 3. Start the Development Server
Run the local development server:
```bash
npm run dev
```

### 4. Open Application in Browser
Open any modern web browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)** (or the hosted preview URL **My Google AI Studio App**)

---

## ✨ Key Features

- **Natural Language to UI:** Type requests like *"Track my startup burn rate"* or *"Student marks dashboard"*.
- **100% Offline Mode:** Toggle **Offline Mode** in the top navigation bar to generate UIs locally with **zero API or cloud dependencies**.
- **Interactive UI Components:**
  - 📊 **Dynamic Charts:** Line, Bar, Area, and Pie charts powered by Recharts.
  - 💳 **Stat KPI Cards:** Customizable values, trend indicators, and color variants.
  - 📋 **Data Tables:** Searchable rows, row addition, and deletion controls.
  - 📝 **Interactive Forms:** Multi-field inputs with live client-side submit feedback.
  - 🛠️ **Checklists & Tasks:** Toggle items, tags, and item creation.
  - 📣 **Alert Banners & Action Buttons:** Dynamic notification triggers.
- **Visual Canvas Editor:** Add, edit, delete, and re-order components directly on the canvas.
- **JSON Schema Editor & Export:** View, edit live JSON schemas, copy to clipboard, or download `.json` files.
- **Saved Workspaces:** Store custom UI snapshots locally in browser storage.
- **Speech-to-Text Voice Input:** Dictate UI prompts using built-in browser Web Speech API.
- **Dark / Light Mode:** High-contrast, tailored visual themes.
