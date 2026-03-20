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

// Open panel when button is clicked
button.addEventListener("click", () => {
  button.style.display = "none";
  panel.classList.add("open");

  // Placeholder — will be replaced with real Claude response later
  setTimeout(() => {
    document.getElementById("cp-explainer-loading").style.display = "none";
    document.getElementById("cp-explainer-content").innerHTML = `
      <p>This is where the explanation will appear.</p>
      <p>Claude will break down the problem step by step.</p>
    `;
  }, 1500);
});

// Close panel
document.getElementById("cp-explainer-close").addEventListener("click", () => {
  panel.classList.remove("open");
  button.style.display = "block";

  // Reset panel content for next time
  document.getElementById("cp-explainer-content").innerHTML = `
    <p id="cp-explainer-loading">Analyzing problem...</p>
  `;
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

console.log(parseProblem());
