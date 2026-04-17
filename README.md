# Web foundations workshop

## Prerequisites

Follow these steps to get a working environment in the browser. You do not need to install Node.js or other tools on your own machine if you use GitHub Codespaces.

1. **Create a GitHub account**  
   Sign up at [github.com](https://github.com) if you do not already have an account.

2. **Make your own copy of this repository**  
   - Click **Use this template** on this repository.  
   - Create a new repository.  
   - Use the same repository name: **web foundations** (or a name you prefer; the steps below are the same).

3. **Open GitHub Codespaces**  
   **Codespaces** is a cloud development environment: GitHub runs a full Linux machine with your repo checked out, a terminal, and VS Code in the browser. You edit and run commands there instead of on your laptop. Personal accounts include about **120 free compute hours per month** (see [GitHub’s Codespaces pricing](https://github.com/pricing) for current limits).

   - Open your new repository on GitHub.  
   - Click the green **Code** button.  
   - Open the **Codespaces** tab.  
   - Choose **Create codespace on main** (or your default branch).  
   - Wait about **five minutes** while the environment installs dependencies and finishes setup.

4. **Start the tutorial app**  
   In the Codespaces terminal, run:

   ```bash
   npm run dev
   ```

   You should see something like this (paths and IP addresses may differ):

   ```text
   @jake-he1 ➜ /workspaces/web-foundations (main) $ npm run dev

   > dev
   > npx --prefix ./epicshop epicshop start --app-location epicshop/node_modules/@zhex900/workshop-app

   🐨 Welcome to the workshop, node!
   Supported keys:
     o - open workshop app
     u - update workshop
     r - restart workshop app
     k - Kody kudos 🐨
     h - help
     q - exit (or Ctrl+C)

   🐨  Let's get learning!
   Local:            http://localhost:5639
   On Your Network:  http://10.0.0.185:5639

   🚀 Starting sidecar processes...
   [EpicMeApp] started
   [EpicMeApp]
   [EpicMeApp] > epic-me-app@1.0.0 dev
   [EpicMeApp] > node server.js
   [EpicMeApp]
   [EpicMeApp] 🚀 Epic Me App starting...
   [EpicMeApp] ✅ Epic Me App started successfully
   [EpicMeApp]

   🌐 Opening browser to http://localhost:5639 ...
   ```

   In **Codespaces**, open the **Ports** panel and forward **5639** if the app does not open automatically, then open the forwarded URL in your browser. Locally, use **http://localhost:5639** (or press **o** in the terminal to open the workshop app, if supported).
