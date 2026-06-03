# 📝 Frontend Blog

A sleek, modern, and lightning-fast frontend blog web application built entirely using semantic HTML5, CSS3 Custom Properties, and Vanilla JavaScript.

This application offers complete **CRUD** (Create, Read, Update, Delete) functionality, persisting all your stories seamlessly in the browser using the Web Storage API (`localStorage`). No backend required, no complex configurations—just premium writing experiences.

---

## ✨ Features

* **Local Storage Persistence:** Your data stays with you. Refreshing the browser or closing the tab won't wipe your stories.
* **Complete CRUD Capabilities:** Easily author new thoughts, read through curated grids, edit past entries, or discard drafts.
* **Polished User Experience:** * Responsive layouts powered by CSS Grid and Flexbox (optimized for desktop, tablet, and mobile viewing).
* Fluid page transitions and feedback animations.
* Graceful "Empty States" handling when no content is present.


* **Security First:** Equipped with a lightweight, robust HTML sanitization engine (`escapeHtml`) to completely mitigate Cross-Site Scripting (XSS) vulnerabilities.

---

## 🛠️ Tech Stack

* **Markup:** HTML5 (Semantic Structure, Responsive Viewports)
* **Styling:** CSS3 (Custom Variables, Backdrop Blur Filters, Linear Gradients, Keyframe Animations)
* **Behavior:** Vanilla JavaScript (ES6+, DOM Manipulation, LocalStorage API, Event-Driven Architecture)

---

## 🚀 Quick Start

Getting started is as simple as opening a file. Because this project requires no compiler or server configuration, you can launch it instantly.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/frontend-blog.git
cd frontend-blog

```

### 2. Launch the Application

Simply double-click the `index.html` file to run it in your favorite browser, or spin up a quick local environment using VS Code's **Live Server** extension.

---

## 📂 Project Architecture

```filepath
frontend-blog/
├── index.html   # Main application shell & view templates
├── style.css    # Layout configurations, typography, and animation layers
└── script.js    # LocalStorage handling, state management, and DOM bindings

```

---

## 🔒 Security Highlight: XSS Protection

The application safely renders arbitrary text inputs using a custom encoding map. This prevents bad actors from executing harmful JavaScript script payloads (`<script>...</script>`) inside post titles or descriptions.

```javascript
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/[&<>]/g, function (m) {
      if (m === "&") return "&amp;";
      if (m === "<") return "&lt;";
      if (m === ">") return "&gt;";
      return m;
    });
}

```

---

*Crafted with ❤️ for Frontend Developers.*
