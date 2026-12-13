
// Get HTML elements
const textInput = document.getElementById("textInput");
const charLimit = document.getElementById("charLimit");
const output = document.getElementById("output");
const message = document.getElementById("message");

const truncateBtn = document.getElementById("truncateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

// Truncate text
truncateBtn.addEventListener("click", () => {
  const text = textInput.value;
  const limit = Number(charLimit.value);

  // Validate input
  if (!text.trim()) {
    message.textContent = "Please enter some text!";
    return;
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 10000) {
    message.textContent = "Enter a limit between 1 and 10000!";
    return;
  }

  // Shorten text if it exceeds the limit
  if (text.length > limit) {
    output.textContent = text.slice(0, limit) + "...";
    message.textContent = `Text truncated to ${limit} characters!`;
  } else {
    output.textContent = text;
    message.textContent = "Your text is already within the limit!";
  }
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  charLimit.value = 100;
  output.textContent = "Your shortened text will appear here.";
  message.textContent = "";
});

// Copy result
copyBtn.addEventListener("click", async () => {
  const result = output.textContent;

  if (
    !result ||
    result === "Your shortened text will appear here."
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
