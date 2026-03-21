// Injects a button on Codeforces problem pages.
// When clicked, the button expands into a side panel showing the AI explanation.

// Button
const button = document.createElement("button");
button.id = "cp-explainer-btn";
button.textContent = "Explain this problem";
document.body.appendChild(button);

// Panel
const panel = document.createElement("div");
panel.id = "cp-explainer-panel";
panel.innerHTML = `
  <div id="cp-explainer-header">
    <span>Problem Explanation</span>
    <button id="cp-explainer-close">✕</button>
  </div>
  <div id="cp-explainer-content">
    <p id="cp-explainer-loading">Analyzing problem...</p>
  </div>
`;
document.body.appendChild(panel);

// Stores the explanation after the first click so we don't call Claude again on the same problem
let cachedContent = null;

// Open panel when button is clicked
button.addEventListener("click", async () => {
  button.style.display = "none";
  panel.classList.add("open");

  if (cachedContent) return;

  const problem = parseProblem();
  await explainProblem(problem);
});

// Sends the parsed problem to Claude and displays the explanation in the panel
async function explainProblem(problem) {
  const userMessage = `
Problem statement:
${problem.statementText}

Input format:
${problem.inputText}

Output format:
${problem.outputText}
  `.trim();

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": CONFIG.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: `You are a competitive programming tutor explaining problems to beginners.
Do NOT solve the problem or write code.
Structure your explanation in exactly these 4 sections:
1. What is the problem actually asking? (restate in plain English, ignore the story/fluff)
2. The key observation (the one insight that unlocks the problem)
3. How to approach it step by step (walk through the logic using the sample input as an example)
4. Why this approach works (intuition — not just the algorithm name, but WHY it fits)
Keep language simple. Avoid jargon. Explain like the reader has never seen this type of problem before.`,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  const data = await response.json();
  const text = data.content[0].text;

  cachedContent = text
    .split("\n")
    .map((line) => `<p>${line}</p>`)
    .join("");

  document.getElementById("cp-explainer-content").innerHTML = cachedContent;
}

// Close panel
document.getElementById("cp-explainer-close").addEventListener("click", () => {
  panel.classList.remove("open");
  button.style.display = "block";
});

// Parser
function parseProblem() {
  const statementEl = document.querySelector(".problem-statement");

  const knownSections = [".header", ".input-specification", ".output-specification", ".sample-tests", ".note"];
  const textDiv = statementEl
    ? [...statementEl.querySelectorAll(":scope > div")]
        .find((div) => !knownSections.some((cls) => div.matches(cls)))
    : null;

  const statementText = textDiv
    ? [...textDiv.querySelectorAll("p")].map((p) => p.textContent.trim()).join("\n\n")
    : "Statement not found";

  const inputEl = document.querySelector(".input-specification");
  const inputText = inputEl
    ? [...inputEl.querySelectorAll("p")].map((p) => p.textContent.trim()).join("\n\n")
    : "Input not found";

  const outputEl = document.querySelector(".output-specification");
  const outputText = outputEl
    ? [...outputEl.querySelectorAll("p")].map((p) => p.textContent.trim()).join("\n\n")
    : "Output not found";

  const examples = [...document.querySelectorAll(".sample-test")].map((test) => ({
    input: test.querySelector(".input pre")?.textContent.trim() ?? "",
    output: test.querySelector(".output pre")?.textContent.trim() ?? "",
  }));

  return { statementText, inputText, outputText, examples };
}
