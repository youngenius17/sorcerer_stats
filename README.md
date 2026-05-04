# NEXUS Hosting & Deployment Guide

This guide will show you how to run your newly created News and Gameplay website on your Windows machine, and how to expose it to the internet using a free domain!

## 1. Running the Site Locally on Windows

To run the site on your computer, you need to execute the server script.
1. **Download Node.js**: If you haven't already, download and install Node.js from [nodejs.org](https://nodejs.org/).
2. **Open your Terminal**: Open Windows PowerShell or Command Prompt, and navigate to this directory (`C:\Users\User\New site`).
3. **Run the server**: 
   Type the following command and hit Enter:
   ```cmd
   node server.js
   ```
4. **View your site**: Open your web browser and go to `http://localhost:3000`. You should see your beautiful new site!

---

## 2. Getting a Free Domain and Hosting it from Windows

If you want your friends to visit your website running on your Windows computer, you don't need to pay for a domain or standard hosting. You can securely tunnel your site to the web!

### Method A: The Easiest Way (LocalTunnel)
LocalTunnel creates a temporary web link to your localhost instantly.
1. Make sure your server is running (`node server.js` is running).
2. Open a **new** separate Command Prompt / PowerShell window.
3. Run this command:
   ```cmd
   npx localtunnel --port 3000
   ```
4. It will generate a random URL (like `https://some-random-words.loca.lt`). You can give this URL to anyone and they will view the site hosted on your Windows PC!

> *Note: This link changes every time you restart Localtunnel.*

### Method B: The Professional Way (DuckDNS + Cloudflare Tunnels)
If you want a permanent free domain, you can use DuckDNS combined with Cloudflare.

**Step 1: Claim your Free Domain**
1. Go to [DuckDNS.org](https://www.duckdns.org/) and log in (e.g., using Google or GitHub).
2. Create a subdomain. For example, type `nexus-gaming123` and click "Add domain". Your free domain is now `nexus-gaming123.duckdns.org`.

**Step 2: Connect via Cloudflare Tunnels (Zero Trust)**
This safely exposes your Windows port 3000 to the domain without modifying your router's port forwarding.
1. Go to [Cloudflare Zero Trust](https://one.dash.cloudflare.com/) (It's 100% free).
2. Create an account, navigate to **Networks > Tunnels** on the sidebar.
3. Click **Create a Tunnel**, name it "My Windows PC".
4. Install the connector on your Windows machine by running the provided command in an Administrator PowerShell window.
5. In the "Public Hostname Page", link your domain (e.g., `your-name.duckdns.org`, or a Cloudflare default one like `.trycloudflare.com`) to `http://localhost:3000`.

**Alternative: Vercel (Cloud Hosting)**
If you decide you *don't* want to keep your Windows PC on 24/7, just upload this folder to GitHub, and link it to [Vercel.com](https://vercel.com) or [Netlify.com](https://netlify.com). They will host your HTML/CSS/JS site for free forever, and give you a free `.vercel.app` or `.netlify.app` domain.
