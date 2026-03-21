# CP Problem Explainer

A Chrome extension that explains competitive programming problems in a beginner-friendly way using Claude AI.

## What it does

Open any Codeforces problem page and click the **"Explain this problem"** button. A side panel slides in with a structured explanation broken into 4 sections:

1. **What is the problem actually asking?** — restated in plain English, no story fluff
2. **The key observation** — the one insight that unlocks the problem
3. **How to approach it step by step** — walkthrough using the sample input
4. **Why this approach works** — intuition behind the logic

The explanation is cached — closing and reopening the panel won't call the API again.

## Setup

1. Clone the repo
2. Create a `config.js` file in the root (this file is gitignored):

```js
const CONFIG = {
  ANTHROPIC_API_KEY: "your-api-key-here",
};
```

3. Get an API key from [console.anthropic.com](https://console.anthropic.com)
4. Open Chrome and go to `chrome://extensions`
5. Enable **Developer mode** (top right)
6. Click **Load unpacked** and select this folder

## Usage

Go to any Codeforces problem page, e.g.:
- `codeforces.com/problemset/problem/1/A`
- `codeforces.com/contest/1/problem/A`

Click the purple **"Explain this problem"** button in the bottom right corner.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension config — which sites to run on, permissions |
| `content.js` | Injected into the page — button, panel, parser, API call |
| `button.css` | Styles for the button and side panel |
| `config.js` | Your API key (not committed to git) |