
// Get HTML elements
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const message = document.getElementById("message");

const uppercaseBtn = document.getElementById("uppercaseBtn");
const lowercaseBtn = document.getElementById("lowercaseBtn");
const titleCaseBtn = document.getElementById("titleCaseBtn");
const sentenceCaseBtn = document.getElementById("sentenceCaseBtn");
const capitalizeBtn = document.getElementById("capitalizeBtn");

const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

// Check whether input is empty
function getInputText() {
  const text = textInput.value;

  if (!text.trim()) {
    message.textContent = "Please enter some text first!";
    return null;
  }

  return text;
}

// Display formatted text
function formatText(formattedText, successMessage) {
  output.textContent = formattedText;
  message.textContent = successMessage;
}

// Convert to uppercase
uppercaseBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  formatText(text.toUpperCase(), "Converted to UPPERCASE!");
});

// Convert to lowercase
lowercaseBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  formatText(text.toLowerCase(), "Converted to lowercase!");
});

// Convert to title case
titleCaseBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const formatted = text.toLowerCase().replace(
    /\b\w/g,
    (char) => char.toUpperCase()
  );

  formatText(formatted, "Converted to Title Case!");
});

// Convert to sentence case
sentenceCaseBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const formatted = text
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, (char) => char.toUpperCase());

  formatText(formatted, "Converted to Sentence Case!");
});

// Capitalize every word
capitalizeBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const formatted = text
    .toLowerCase()
    .replace(/(^|\s)\S/g, (char) => char.toUpperCase());

  formatText(formatted, "Every word capitalized!");
});

// Copy formatted text
copyBtn.addEventListener("click", async () => {
  const result = output.textContent;

  if (
    !result ||
    result === "Your formatted text will appear here."
  ) {
    message.textContent = "There is no result to copy!";
    return;
  }

  try {
    await navigator.clipboard.writeText(result);
    message.textContent = "Text copied successfully!";
  } catch (error) {
    message.textContent = "Unable to copy. Please try again.";
  }
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  output.textContent = "Your formatted text will appear here.";
  message.textContent = "";
});
