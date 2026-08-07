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

---

## 📖 Detailed Documentation

### 1. Natural Language UI Generation
At the core of GenUI Builder is its Generative UI engine. 
- **Online Mode:** Prompts are sent to a Gemini AI model via the Express backend, which parses the request and dynamically constructs a complete JSON schema tailored to the user's intent.
- **Offline Mode:** When activated, or when the system detects no internet/API key, it utilizes a local rule-engine to parse keywords and serve intelligent fallback schemas (e.g., Student Dashboards, Startup Burn Rates, or simple Registration Forms).

### 2. Canvas & Component Management
The generated UI is not static. Users can interact with every element on the canvas:
- **Edit:** Click on the edit icon for any component to change its title, values, colors, or data.
- **Move (Reorder):** Hover over components to reveal order controls, allowing you to rearrange the canvas grid structure.
- **Delete:** Remove unnecessary components instantly.
- **Add Component:** Manually add new components (cards, charts, tables, forms, etc.) using the "+ Add Component" button in the navbar.

### 3. State & Schema Operations
- **Export & Import JSON:** Any UI design can be downloaded to your local machine as a `.json` schema file. You can restore designs at any point by using the **Import** button.
- **Live JSON Schema Viewer:** Click "JSON Schema" in the navbar to open an integrated code editor. You can edit the raw JSON data manually and apply changes to instantly update the rendered UI canvas.
- **Saved Workspaces:** Use the bookmark drawer to snapshot and store UI layouts in your browser's `localStorage` for quick access across sessions.
- **Clear Canvas:** Reset the environment to a blank slate to start a new design.

### 4. Interactive Components
- **Data Tables:** Support dynamic row manipulation—users can add new rows with realistic mock data or delete existing rows directly from the table UI.
- **Lists & Tasks:** Support toggling item statuses (e.g., from 'pending' to 'completed') and adding new list items interactively.
- **Forms:** Can be submitted interactively, simulating client-side validation and form submission feedback.
- **Dynamic Charts:** Powered by Recharts, offering responsive Area, Bar, Line, and Pie charts that visually scale with the container.

### 5. UI, Theming & Accessibility
- **Dark Mode / Light Mode:** A robust theming system (powered by Tailwind CSS v4) that automatically switches the color palette between light and dark backgrounds for maximum accessibility and visual preference.
- **Responsive Layout:** The grid structure automatically adjusts from a single-column layout on mobile devices to a dense multi-column layout on large displays.
