// This script runs automatically on Codeforces problem pages.
// Right now it just injects a button — nothing more.

const button = document.createElement("button");
button.id = "cp-explainer-btn";
button.textContent = "Explain this problem";

document.body.appendChild(button);

button.addEventListener("click", () => {
  alert("Coming soon: explanation will appear here.");
});
