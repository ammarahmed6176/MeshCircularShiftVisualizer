# Mesh Circular Shift Visualizer

This is a full-stack interactive web application that visualizes the parallel computing circular q-shift operation on a 2D mesh topology.

## Algorithm Details

A circular q-shift is performed in two efficient stages:
1. **Row Shift:** Each node shifts within its row by `(q mod √p)` positions.
2. **Column Shift:** Each node shifts within its column by `⌊q / √p⌋` positions.

## Structure
- \`public/\` - Static assets
- \`src/components/\` - UI logic (Mesh Grid, Controls, Complexity)
- \`src/utils/\` - Pure algorithms (shift logic)
- \`index.html\` - Entry layout

## Setup & Deployment Instructions

### How to Run Locally
1. Clone this repository to your local machine.
2. Serve the directory using a local web server (because it uses JS ES6 modules).
   Example using VS Code: Install the **"Live Server"** extension and click "Go Live" on `index.html`.
   Example using Python: run `python -m http.server 8080` and visit `http://localhost:8080` in your browser.

### How to Deploy
1. Ensure your GitHub repo is set to Public.
2. Push all files to the `main` branch.
3. Link your repository to **Vercel** or **Netlify**:
   - Go to vercel.com or netlify.com.
   - Click "New Project" / "Add New Site".
   - Select your repository and click "Deploy" (no build command required since this is a Vanilla JS static site).

**Live Deployment URL:** [Insert URL Here]
