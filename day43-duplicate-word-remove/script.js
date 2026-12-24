
// Get HTML elements
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const message = document.getElementById("message");

const caseSensitive = document.getElementById("caseSensitive");
const removeDuplicatesBtn = document.getElementById("removeDuplicatesBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const placeholder = "Your cleaned text will appear here.";

// Remove duplicate words
removeDuplicatesBtn.addEventListener("click", () => {
  const text = textInput.value;

  if (!text.trim()) {
    message.textContent = "Please enter some text first!";
    return;
  }

  const words = text.split(/\s+/);
  const seenWords = new Set();
  const uniqueWords = [];

  let removedCount = 0;

  words.forEach((word) => {
    // Normalize word for comparison
    const comparisonWord = caseSensitive.checked
      ? word
      : word.toLowerCase();

    if (seenWords.has(comparisonWord)) {
      removedCount++;
    } else {
      seenWords.add(comparisonWord);
      uniqueWords.push(word);
    }
  });

  // Display unique words
  output.textContent = uniqueWords.join(" ");

  message.textContent = removedCount > 0
    ? `${removedCount} duplicate word(s) removed!`
    : "No duplicate words found!";
});

// Clear input and output
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  output.textContent = placeholder;
  caseSensitive.checked = false;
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
    message.textContent = "Cleaned text copied successfully!";
  } catch (error) {
    message.textContent = "Unable to copy. Please try again.";
  }
});
