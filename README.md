# ✉️ Contact Form

A two-column contact page with a validated form, a live character counter, a loading spinner and toast notifications. The submit is simulated, and the code shows exactly where to connect a real API.

![Contact Form screenshot](screenshot.png)

## ✨ Features
- Validation for name, email, topic and message (minimum 10 characters)
- Errors appear on blur or on change, with a shake effect
- Live character counter (0 / 500)
- Loading spinner while "sending"
- Animated success and error toast messages
- Responsive layout: two columns on desktop, one on mobile

## 🛠 Tech Stack
- HTML5, CSS3 (grid, gradients, keyframes)
- Vanilla JavaScript

## 🚀 How to Run
1. Open `index.html` in your browser.
2. Submit an empty form to see validation, then fill it in to send.

## 🔌 Connecting a Real Backend
Replace the `setTimeout` block in the `submit` handler with a `fetch()` call to your endpoint, for example:
```js
await fetch("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, topic, message })
});
```

## 📂 Structure
```
09-contact-form/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Validating several field types with one rule table
- Showing errors at the right time (blur vs. submit)
- Button loading states
- Creating toast notifications in the DOM
