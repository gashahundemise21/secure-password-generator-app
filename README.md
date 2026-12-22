# Secure Password Generator

Generates strong passwords in your browser with the Web Crypto API. No password is sent anywhere or saved: the history lives in memory and disappears when you close the tab.

<img src="docs/screenshot.png" width="640" alt="The generator showing a 16-character password rated very strong, a length slider, character options and a session history">

## Features

- Length from 4 to 64 characters
- Uppercase, lowercase, numbers and symbols, with at least one character from each type you select
- Options to leave out look-alike characters (`0 O o 1 l I`) and to avoid repeats where the length allows
- Strength meter, one-click copy and a history of your last 10 passwords

## How it stays random

- Random numbers come from `crypto.getRandomValues()`, never `Math.random()`.
- Values that would cause modulo bias are thrown away and drawn again, so every character is equally likely within its set.
- The result is shuffled with a Fisher–Yates shuffle that uses the same random source.

The code is in [`passwordGenerator.js`](apps/secure-password-generator/src/utils/passwordGenerator.js). The strength meter looks only at length and character types, so treat it as a guide.

## Run it

```bash
git clone https://github.com/gashahundemise21/secure-password-generator-app.git
cd secure-password-generator-app
npm install
cd apps/secure-password-generator
npm run dev
```

Run the tests with `npm test`, and make a production build with `npm run build`.

Built with React, Vite, Vitest and React Testing Library.
