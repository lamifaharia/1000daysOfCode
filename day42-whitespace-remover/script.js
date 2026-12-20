
// Get HTML elements
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const message = document.getElementById("message");

const trimBtn = document.getElementById("trimBtn");
const removeAllBtn = document.getElementById("removeAllBtn");
const removeLineBtn = document.getElementById("removeLineBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const placeholder = "Your cleaned text will appear here.";

// Get and validate input
function getInputText() {
  const text = textInput.value;

  if (!text.trim()) {
    message.textContent = "Please enter some text first!";
    return null;
  }

  return text;
}

// Display cleaned text
function displayResult(cleanedText, successMessage) {
  output.textContent = cleanedText;
  message.textContent = successMessage;
}

// Remove extra spaces
trimBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const cleanedText = text
    .split("\n")
    .map(line => line.trim().replace(/[ \t]+/g, " "))
    .join("\n");

  displayResult(cleanedText, "Extra spaces removed!");
});

// Remove all spaces and line breaks
removeAllBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const cleanedText = text.replace(/\s/g, "");

  displayResult(cleanedText, "All whitespace removed!");
});

// Remove extra blank lines
removeLineBtn.addEventListener("click", () => {
  const text = getInputText();
  if (text === null) return;

  const cleanedText = text
    .split(/\r?\n/)
    .filter(line => line.trim() !== "")
    .join("\n");

  displayResult(cleanedText, "Extra line breaks removed!");
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  output.textContent = placeholder;
  message.textContent = "";
});

// Copy cleaned text
copyBtn.addEventListener("click", async () => {
  const result = output.textContent;

  if (!result || result === placeholder) {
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
