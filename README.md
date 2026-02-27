# Smart Route Generator (Roteirizador Inteligente)

A lightweight, zero-backend web application designed to optimize multi-stop routing for field professionals, such as medical representatives, sales teams, and delivery drivers.

This tool circumvents the manual effort of inputting multiple addresses into GPS apps by taking a raw list of addresses from a spreadsheet and automatically generating optimized, click-to-open Google Maps route batches.

### Table of Contents

- The Problem
- The Solution
- API Reference & Architecture
- How to Use
- Tech Stack
- About the Author

### 🎯 The Problem

Standard Google Maps interfaces (both web and mobile) have a hard technical limit: they only allow a maximum of 10 destinations per route.

For professionals who need to visit 30-40 locations in a single day, manually splitting and typing these addresses while driving is:

Highly inefficient.

Prone to typographical errors.

Dangerous if attempted while on the road.

### 💡 The Solution

This application solves the problem using a pure client-side architecture. It processes a large text block of addresses, automatically chunks them into acceptable batches, and generates direct actionable links.

- Key Features
- Feature
- Description
- Batch Processing
- Paste up to hundreds of addresses at once directly from Excel/CSV.
- Intelligent Chunking
- Automatically divides the list into compliant Google Maps batches (9 or 10 stops).
- Custom Origin
- Set a default starting point (e.g., home or office).
- Zero Backend
- Privacy-first approach. All processing is done via Vanilla JS in the browser.

### 🛠️ API Reference & Technical Architecture

This project does not use the paid Google Maps Directions API (REST/JSON). Instead, it cleverly utilizes the Google Maps URLs API to create a seamless handover from the web app to the native Google Maps application.

- Google Maps URLs (Cross-Platform)
- Official Documentation: Google Maps URLs Guide
- Action Used: Directions action (dir)

How the algorithm works (URL Construction):

// Example of the core logic building the URL
const baseUrl = "[https://www.google.com/maps/dir/](https://www.google.com/maps/dir/)";
const origin = encodeURIComponent("Home Address");
const destinations = ["Address 1", "Address 2"].map(addr => encodeURIComponent(addr)).join("/");

const finalUrl = `${baseUrl}${origin}/${destinations}`;


Output Example:
https://www.google.com/maps/dir/Origin/Destination1/Destination2/...

This approach guarantees that the user does not need to configure an API key, preventing billing issues while delivering a highly functional MVP (Minimum Viable Product).

### 🚀 How to Use

Open the App: Open the index.html file in any modern web browser.

Paste Addresses: Copy a column of addresses from your spreadsheet and paste it into the main text area.

Tip: Ensure each address is on a new line.

Set Start Location (Optional): Enter your starting address.

Generate: Click the "Gerar Links de Rota" button.

Navigate: The app will output several batches. Clicking "Abrir no Maps" will open the Google Maps app with the route already plotted.

### 💻 Tech Stack

- HTML5 & Vanilla JavaScript (ES6)
- Tailwind CSS - via CDN for rapid prototyping.
- Lucide Icons - Lightweight, beautiful SVG icons.
- Github Pages


### 👨‍🏫 About the Author

Leonardo Rocha IT Manager, Professor, and Computer Science Researcher.

This project bridges the gap between academic logic algorithms (addressing simplified variations of the Traveling Salesperson Problem) and practical, everyday market needs.

Disclaimer: This is an independent project and is not officially affiliated with Google LLC. It utilizes publicly documented URL schemes.