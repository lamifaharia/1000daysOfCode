
// Get HTML elements
const textInput = document.getElementById("textInput");
const repeatCount = document.getElementById("repeatCount");
const output = document.getElementById("output");
const message = document.getElementById("message");

const repeatBtn = document.getElementById("repeatBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

// Repeat text
repeatBtn.addEventListener("click", () => {
  const text = textInput.value;
  const count = Number(repeatCount.value);

  // Validate input
  if (!text.trim()) {
    message.textContent = "Please enter some text!";
    return;
  }

  if (!Number.isInteger(count) || count < 1 || count > 100) {
    message.textContent = "Enter a number between 1 and 100!";
    return;
  }

  // Repeat text with line breaks
  const repeatedText = Array(count).fill(text).join("\n");

  output.textContent = repeatedText;
  message.textContent = `Text repeated ${count} times successfully!`;
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  repeatCount.value = 3;
  output.textContent = "Your repeated text will appear here.";
  message.textContent = "";
});

// Copy result
copyBtn.addEventListener("click", async () => {
  const result = output.textContent;

  if (
    !result ||
    result === "Your repeated text will appear here."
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
