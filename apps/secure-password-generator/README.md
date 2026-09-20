# Secure Password Generator

A secure, responsive password generator built with React and Vite. It generates cryptographically secure passwords locally in the browser using the `window.crypto.getRandomValues()` API.

## Features

- Cryptographically secure password generation
- Adjustable length (4-64 characters)
- Customizable character sets (Uppercase, Lowercase, Numbers, Symbols)
- Advanced Options: Exclude ambiguous characters, Avoid duplicate characters
- Visual password strength indicator
- Session password history
- One-click copy to clipboard with fallback
- Fully responsive and accessible UI (dark mode themed)

## Technologies Used

- **React** for building the user interface
- **Vite** for fast, modern build tooling
- **Lucide React** for crisp, scalable icons
- **Vanilla CSS** for styling
- **Vitest & React Testing Library** for automated testing

## Security Approach

This application does not rely on `Math.random()`, which is not cryptographically secure and is vulnerable to prediction. Instead, it utilizes `window.crypto.getRandomValues()` to securely generate random bytes, and properly maps them to avoid modulo bias.

All password generation happens strictly on the client side. No data is ever transmitted to a server.

## Installation and Usage

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd secure-password-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open your browser to the local URL provided by Vite.

## Testing

Run the automated test suite using Vitest:

```bash
npm run test
```

## Build

To create a production-ready build:

```bash
npm run build
```
The compiled files will be located in the `dist` directory.
