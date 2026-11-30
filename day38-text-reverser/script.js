
// Get HTML elements
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const message = document.getElementById("message");

const reverseTextBtn = document.getElementById("reverseTextBtn");
const reverseWordsBtn = document.getElementById("reverseWordsBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

// Reverse all characters
reverseTextBtn.addEventListener("click", () => {
  const text = textInput.value;

  if (!text.trim()) {
    message.textContent = "Please enter some text first!";
    return;
  }

  output.textContent = [...text].reverse().join("");
  message.textContent = "Text reversed successfully!";
});

// Reverse the order of words
reverseWordsBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    message.textContent = "Please enter some text first!";
    return;
  }

  output.textContent = text.split(/\s+/).reverse().join(" ");
  message.textContent = "Word order reversed successfully!";
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  output.textContent = "Your reversed text will appear here.";
  message.textContent = "";
});

// Copy reversed text
copyBtn.addEventListener("click", async () => {
  const result = output.textContent;

  if (
    !result ||
    result === "Your reversed text will appear here."
  ) {
    message.textContent = "There is no result to copy!";
    return;
  }

  try {
    await navigator.clipboard.writeText(result);
    message.textContent = "Result copied successfully!";
  } catch (error) {
    message.textContent = "Unable to copy. Please try again.";
  }
});
